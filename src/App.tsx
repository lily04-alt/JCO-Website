import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BlastDoorTransition } from './components/BlastDoorTransition';
import { FloatingHomeButton } from './components/FloatingHomeButton';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { FEATURES } from './config/features';
import { PAGE_SEO_META, SERVICES_LIST } from './data/jcoContent';
import { AboutPage } from './pages/AboutPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { EquipmentPage } from './pages/EquipmentPage';
import { HomePage } from './pages/HomePage';
import { IndustriesPage } from './pages/IndustriesPage';
import { MandatesQhsePage } from './pages/MandatesQhsePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { RfqPage } from './pages/RfqPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import type { PageSlug, ProductItem, RfqLineItem, ServiceItem } from './types/jco';
import {
  removeRfqItem,
  resolveAppRoute,
  updateRfqItemNotes,
  updateRfqItemQuantity,
  upsertRfqItem,
} from './utils/rfqLogic';

const SERVICE_IDS = SERVICES_LIST.map((s) => s.id);

function getInitialRoute(): { page: PageSlug; serviceId: string | null } {
  return resolveAppRoute(window.location.pathname, window.location.hash, SERVICE_IDS);
}

function getStoredRfqItems(): RfqLineItem[] {
  try {
    const raw = window.sessionStorage.getItem('jco_rfq_items');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [route, setRoute] = useState<{ page: PageSlug; serviceId: string | null }>(getInitialRoute);
  const [rfqItems, setRfqItems] = useState<RfqLineItem[]>(getStoredRfqItems);
  const prefersReducedMotion = useReducedMotion();

  const activePage =
    route.page === 'careers' && !FEATURES.careers ? 'home' : route.page;

  const activeService =
    activePage === 'services' && route.serviceId
      ? SERVICES_LIST.find((s) => s.id === route.serviceId) ?? null
      : null;

  useEffect(() => {
    try {
      window.sessionStorage.setItem('jco_rfq_items', JSON.stringify(rfqItems));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  }, [rfqItems]);

  useEffect(() => {
    const handleRouteChange = () => {
      setRoute(resolveAppRoute(window.location.pathname, window.location.hash, SERVICE_IDS));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('hashchange', handleRouteChange);
    };
  }, []);

  useEffect(() => {
    const meta = activeService
      ? {
          title: `${activeService.title} | JCO Oil and Gas Services Limited`,
          description: activeService.summary,
        }
      : PAGE_SEO_META[activePage];

    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
  }, [activePage, activeService]);

  const navigate = (page: PageSlug, serviceId: string | null = null) => {
    const targetPage = page === 'careers' && !FEATURES.careers ? 'home' : page;
    const validServiceId =
      targetPage === 'services' && serviceId && SERVICE_IDS.includes(serviceId) ? serviceId : null;
    setRoute({ page: targetPage, serviceId: validServiceId });

    const targetPath =
      targetPage === 'home'
        ? '/'
        : targetPage === 'services' && validServiceId
          ? `/services/${validServiceId}`
          : `/${targetPage}`;

    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page: targetPage, serviceId: validServiceId }, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleAddProduct = (product: ProductItem) => {
    setRfqItems((prev) =>
      upsertRfqItem(prev, {
        itemId: product.id,
        partCode: product.partCode,
        itemName: product.name,
        unit: product.unit,
      })
    );
  };

  const handleRequestServiceQuote = (service: ServiceItem) => {
    setRfqItems((prev) =>
      upsertRfqItem(prev, {
        itemId: `service-${service.id}`,
        partCode: `SRV-${service.index}`,
        itemName: `${service.title} Scope`,
        unit: 'Package',
        notes: 'Service mobilization / technical scope inquiry',
      })
    );
    navigate('rfq');
  };

  const handleAddCustomItem = (item: {
    itemName: string;
    partCode: string;
    unit: string;
    quantity: number;
  }) => {
    setRfqItems((prev) =>
      upsertRfqItem(
        prev,
        {
          itemId: `custom-${Date.now()}`,
          partCode: item.partCode,
          itemName: item.itemName,
          unit: item.unit,
        },
        item.quantity
      )
    );
  };

  const totalRfqCount = rfqItems.reduce((sum, item) => sum + item.quantity, 0);
  const routeKey = activeService ? `services-${activeService.id}` : activePage;

  return (
    <div
      className="flex min-h-screen flex-col bg-[#0A0F1A] text-[#E8ECF0]"
      data-active-page={activePage}
    >
      <BlastDoorTransition routeKey={routeKey} />

      <Navbar
        activePage={activePage}
        activeServiceId={activeService?.id ?? null}
        onNavigate={navigate}
        rfqCount={totalRfqCount}
      />

      <main className="flex-1">
        <motion.div
          key={routeKey}
          initial={prefersReducedMotion ? false : { opacity: 0.92 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          {activePage === 'home' && <HomePage onNavigate={navigate} />}
          {activePage === 'about' && <AboutPage onNavigate={navigate} />}
          {activePage === 'mandates-qhse' && <MandatesQhsePage onNavigate={navigate} />}
          {activePage === 'services' && activeService && (
            <ServiceDetailPage
              service={activeService}
              onBackToServices={() => navigate('services', null)}
              onRequestServiceQuote={handleRequestServiceQuote}
              onNavigate={navigate}
            />
          )}
          {activePage === 'services' && !activeService && (
            <ServicesPage
              onRequestServiceQuote={handleRequestServiceQuote}
              onSelectServiceDetail={(id) => navigate('services', id)}
              onNavigate={navigate}
            />
          )}
          {activePage === 'products' && (
            <ProductsPage
              rfqItems={rfqItems}
              onAddProduct={handleAddProduct}
              onNavigate={navigate}
            />
          )}
          {activePage === 'equipment' && <EquipmentPage onNavigate={navigate} />}
          {activePage === 'projects' && <ProjectsPage onNavigate={navigate} />}
          {activePage === 'industries' && <IndustriesPage onNavigate={navigate} />}
          {activePage === 'careers' && FEATURES.careers && <CareersPage />}
          {activePage === 'contact' && <ContactPage onNavigate={navigate} />}
          {activePage === 'rfq' && (
            <RfqPage
              items={rfqItems}
              onUpdateQuantity={(id, qty) =>
                setRfqItems((prev) => updateRfqItemQuantity(prev, id, qty))
              }
              onUpdateNotes={(id, notes) =>
                setRfqItems((prev) => updateRfqItemNotes(prev, id, notes))
              }
              onRemoveItem={(id) => setRfqItems((prev) => removeRfqItem(prev, id))}
              onAddCustomItem={handleAddCustomItem}
              onClearItems={() => setRfqItems([])}
              onNavigate={navigate}
            />
          )}
        </motion.div>
      </main>

      <FloatingHomeButton
        activePage={activePage}
        onNavigateHome={() => navigate('home')}
      />

      <Footer onNavigate={navigate} />
    </div>
  );
}
