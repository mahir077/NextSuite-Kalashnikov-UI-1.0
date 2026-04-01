import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { POS } from './components/POS';
import { ProductsList } from './components/ProductsList';
import { AddProduct } from './components/AddProduct';
import { Customers } from './components/Customers';
import { PurchaseManagement } from './components/PurchaseManagement';
import { SalesList } from './components/SalesList';
import { SaleReturns } from './components/SaleReturns';
import { Suppliers } from './components/Suppliers';
import { Inventory } from './components/Inventory';
import { SalesReport, StockReport, CustomerDueReport, SupplierPayableReport } from './components/Reports';
import { UserManagement } from './components/UserManagement';
import { Settings } from './components/Settings';
import { Page } from './types';

export default function App() {
  const [activePage, setActivePage] = useState<Page>('Dashboard');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const renderPage = () => {
    switch (activePage) {
      case 'Dashboard': return <Dashboard />;
      case 'Billing / POS': return <POS />;
      case 'Products List': return <ProductsList />;
      case 'Add Product': return <AddProduct />;
      case 'Customers': return <Customers />;
      case 'Purchase Management': return <PurchaseManagement />;
      case 'Sales List': return <SalesList />;
      case 'Sale Returns': return <SaleReturns />;
      case 'Suppliers': return <Suppliers />;
      case 'Inventory / Stock': return <Inventory />;
      case 'Sales Report': return <SalesReport />;
      case 'Stock Report': return <StockReport />;
      case 'Customer Due Report': return <CustomerDueReport />;
      case 'Supplier Payable Report': return <SupplierPayableReport />;
      case 'User Management': return <UserManagement />;
      case 'Settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-content font-sans overflow-hidden">
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <div className={`fixed lg:static inset-y-0 left-0 z-30 transform transition-transform duration-300 ease-in-out ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <Sidebar activePage={activePage} setActivePage={(page) => {
          setActivePage(page);
          setIsSidebarOpen(false);
        }} />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <Header 
          activePage={activePage} 
          isDarkMode={isDarkMode} 
          setIsDarkMode={setIsDarkMode}
          toggleSidebar={toggleSidebar}
        />
        
        <main className="flex-1 overflow-y-auto custom-scrollbar relative">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
