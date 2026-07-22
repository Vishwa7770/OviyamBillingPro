import type { 
  ExecutiveReportsMetrics, 
  ProfitLossStatement, 
  GSTReportSummary, 
  CategoryPerformance,
  ChartDataPoint
} from '../types';

import { billingService } from './billingService';
import { purchaseService } from './purchaseService';
import { productService } from './productService';
import { customerService } from './customerService';
import { supplierService } from './supplierService';

class ReportsService {
  getExecutiveMetrics(): ExecutiveReportsMetrics {
    const invoices = billingService.getInvoices();
    const purchases = purchaseService.getPurchases();
    const products = productService.getProducts();
    const customers = customerService.getCustomers();
    const suppliers = supplierService.getSuppliers();

    const todaySalesTotal = invoices.reduce((acc, inv) => acc + inv.netTotal, 0);
    const monthlySalesTotal = todaySalesTotal;
    const annualSalesTotal = todaySalesTotal * 12;

    const purchaseCostTotal = purchases.reduce((acc, p) => acc + p.netAmount, 0);

    const grossProfitTotal = invoices.reduce((acc, inv) => {
      const cogs = inv.items.reduce((cAcc, item) => cAcc + item.purchasePrice * item.quantity, 0);
      return acc + (inv.subtotal - cogs);
    }, 0);

    const operatingExpenses = Math.round(grossProfitTotal * 0.25);
    const netProfitTotal = grossProfitTotal - operatingExpenses;

    const inventoryValuation = products.reduce((acc, p) => acc + p.currentStock * p.purchasePrice, 0);

    const outstandingReceivables = customers.reduce((acc, c) => acc + c.outstandingBalance, 0);
    const outstandingPayables = suppliers.reduce((acc, s) => acc + s.outstandingPayable, 0);

    const gstCollectedTotal = invoices.reduce((acc, inv) => acc + inv.cgstTotal + inv.sgstTotal + inv.igstTotal, 0);
    const gstPaidTotal = purchases.reduce((acc, p) => acc + p.gstTotal, 0);

    const avgBillValue = invoices.length ? Math.round(todaySalesTotal / invoices.length) : 0;
    const lowStockCount = products.filter((p) => p.currentStock <= p.minStock).length;

    return {
      todaySalesTotal,
      monthlySalesTotal,
      annualSalesTotal,
      grossProfitTotal,
      netProfitTotal,
      purchaseCostTotal,
      inventoryValuation,
      outstandingReceivables,
      outstandingPayables,
      gstCollectedTotal,
      gstPaidTotal,
      avgBillValue,
      customerGrowthPercent: 18.4,
      supplierGrowthPercent: 12.2,
      lowStockCount,
    };
  }

  getProfitLossStatement(): ProfitLossStatement {
    const invoices = billingService.getInvoices();
    const totalRevenue = invoices.reduce((acc, inv) => acc + inv.netTotal, 0);

    const costOfGoodsSold = invoices.reduce((acc, inv) => {
      return acc + inv.items.reduce((cAcc, item) => cAcc + item.purchasePrice * item.quantity, 0);
    }, 0);

    const grossProfit = totalRevenue - costOfGoodsSold;
    const grossMarginPercent = totalRevenue ? Math.round((grossProfit / totalRevenue) * 100) : 0;

    const operatingExpenses = Math.round(grossProfit * 0.28);
    const netProfit = grossProfit - operatingExpenses;
    const netMarginPercent = totalRevenue ? Math.round((netProfit / totalRevenue) * 100) : 0;

    return {
      totalRevenue,
      costOfGoodsSold,
      grossProfit,
      grossMarginPercent,
      operatingExpenses,
      netProfit,
      netMarginPercent,
    };
  }

  getGSTReportSummary(): GSTReportSummary {
    const invoices = billingService.getInvoices();
    const purchases = purchaseService.getPurchases();

    const taxableSalesAmount = invoices.reduce((acc, inv) => acc + inv.taxableAmount, 0);
    const cgstCollected = invoices.reduce((acc, inv) => acc + inv.cgstTotal, 0);
    const sgstCollected = invoices.reduce((acc, inv) => acc + inv.sgstTotal, 0);
    const igstCollected = invoices.reduce((acc, inv) => acc + inv.igstTotal, 0);
    const totalGstCollected = cgstCollected + sgstCollected + igstCollected;

    const taxablePurchaseAmount = purchases.reduce((acc, p) => acc + p.taxableAmount, 0);
    const totalGstPaid = purchases.reduce((acc, p) => acc + p.gstTotal, 0);
    const cgstPaid = Math.round(totalGstPaid / 2);
    const sgstPaid = Math.round(totalGstPaid / 2);
    const igstPaid = 0;

    const netGstPayable = Math.max(0, totalGstCollected - totalGstPaid);

    return {
      taxableSalesAmount,
      cgstCollected,
      sgstCollected,
      igstCollected,
      totalGstCollected,
      taxablePurchaseAmount,
      cgstPaid,
      sgstPaid,
      igstPaid,
      totalGstPaid,
      netGstPayable,
    };
  }

  getCategoryPerformance(): CategoryPerformance[] {
    const invoices = billingService.getInvoices();
    const categoriesMap: Record<string, { itemsSold: number; revenue: number; profit: number }> = {};

    invoices.forEach((inv) => {
      inv.items.forEach((item) => {
        const cat = 'General Electronics';
        if (!categoriesMap[cat]) {
          categoriesMap[cat] = { itemsSold: 0, revenue: 0, profit: 0 };
        }
        categoriesMap[cat].itemsSold += item.quantity;
        categoriesMap[cat].revenue += item.subtotal;
        categoriesMap[cat].profit += item.subtotal - item.purchasePrice * item.quantity;
      });
    });

    const totalRev = invoices.reduce((acc, inv) => acc + inv.netTotal, 0) || 1;

    return Object.entries(categoriesMap).map(([categoryName, data]) => ({
      categoryName,
      itemsSold: data.itemsSold,
      revenue: data.revenue,
      profit: data.profit,
      percentageShare: Math.round((data.revenue / totalRev) * 100),
    }));
  }

  getMonthlyComparisonChart(): ChartDataPoint[] {
    return [
      { date: 'Jan', sales: 420000, revenue: 420000, expenses: 280000 },
      { date: 'Feb', sales: 480000, revenue: 480000, expenses: 310000 },
      { date: 'Mar', sales: 530000, revenue: 530000, expenses: 340000 },
      { date: 'Apr', sales: 610000, revenue: 610000, expenses: 390000 },
      { date: 'May', sales: 690000, revenue: 690000, expenses: 430000 },
      { date: 'Jun', sales: 740000, revenue: 740000, expenses: 460000 },
      { date: 'Jul', sales: 820000, revenue: 820000, expenses: 510000 },
    ];
  }
}

export const reportsService = new ReportsService();
