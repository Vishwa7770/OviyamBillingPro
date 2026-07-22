import React, { useState } from 'react';
import { Printer } from 'lucide-react';
import { Modal } from '../common/Modal';
import { BarcodeCanvas } from '../common/BarcodeCanvas';
import { useCompany } from '../../context/CompanyContext';
import type { BillInvoice } from '../../types';

interface PrintInvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  invoice: BillInvoice | null;
}

export const PrintInvoiceModal: React.FC<PrintInvoiceModalProps> = ({
  isOpen,
  onClose,
  invoice,
}) => {
  const { company, settings } = useCompany();
  const [printFormat, setPrintFormat] = useState<'a4' | 'thermal'>('a4');

  if (!invoice) return null;

  const symbol = settings.currencySymbol || '₹';

  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Invoice Print & Preview Engine" maxWidth="4xl">
      <div className="space-y-4">
        {/* Print Format Selector Toolbar */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Format:</span>
            <button
              onClick={() => setPrintFormat('a4')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                printFormat === 'a4'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              A4 Full Page Tax Invoice
            </button>
            <button
              onClick={() => setPrintFormat('thermal')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                printFormat === 'thermal'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              80mm Thermal Receipt
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 shadow"
            >
              <Printer className="w-4 h-4" /> Print Receipt
            </button>
          </div>
        </div>

        {/* Printable Canvas Container */}
        <div className="p-6 rounded-2xl bg-white text-slate-900 border border-slate-200 shadow-inner max-h-[70vh] overflow-y-auto print:p-0 print:border-none print:shadow-none">
          {printFormat === 'a4' ? (
            /* A4 TAX INVOICE FORMAT */
            <div className="space-y-6 max-w-3xl mx-auto text-xs">
              {/* Header */}
              <div className="flex justify-between items-start border-b pb-4">
                <div className="flex items-center gap-3">
                  <img src={company.logoUrl} alt="Logo" className="w-12 h-12 rounded-xl object-cover border" />
                  <div>
                    <h2 className="text-lg font-black tracking-tight text-slate-900">{company.name}</h2>
                    <p className="text-[11px] text-slate-500">{company.tagline}</p>
                    <p className="text-[10px] text-slate-500">{company.address}, {company.city} • GSTIN: {company.taxId}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-block px-2.5 py-1 rounded bg-indigo-50 text-indigo-700 font-extrabold text-xs uppercase tracking-wider mb-1">
                    TAX INVOICE
                  </span>
                  <div className="font-mono font-bold text-sm text-slate-900">{invoice.invoiceNo}</div>
                  <div className="text-[11px] text-slate-500">Date: {invoice.date} {invoice.time}</div>
                </div>
              </div>

              {/* Customer & Prescriptions Info */}
              <div className="grid grid-cols-2 gap-4 p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Customer Details</span>
                  <div className="font-bold text-slate-900 text-sm mt-0.5">{invoice.customerName}</div>
                  <div className="text-[11px] text-slate-600 font-mono">Phone: {invoice.customerPhone}</div>
                  {invoice.customerGst && <div className="text-[10px] text-slate-500 font-mono">GSTIN: {invoice.customerGst}</div>}
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Payment Info</span>
                  <div className="font-bold text-slate-900 mt-0.5">Mode: {invoice.paymentMethod}</div>
                  <div className="text-[11px] text-slate-600 font-mono">Status: <span className="font-bold text-emerald-600 uppercase">{invoice.status}</span></div>
                  <div className="text-[10px] text-slate-500">Cashier: {invoice.salesperson}</div>
                </div>
              </div>

              {/* Optical Prescription Table if exists */}
              {invoice.opticalPrescription && (
                <div className="p-3 rounded-xl bg-purple-50/60 border border-purple-200 space-y-2">
                  <div className="flex justify-between items-center text-[11px] font-bold text-purple-900 border-b border-purple-200 pb-1">
                    <span>👓 Optical Lens Prescription Specs</span>
                    <span>Doctor: {invoice.opticalPrescription.doctorName || 'Dr. Sight'} • Rx#: {invoice.opticalPrescription.prescriptionNo}</span>
                  </div>
                  <table className="w-full text-center text-[10px] font-mono border-collapse">
                    <thead>
                      <tr className="bg-purple-100 text-purple-900 font-bold">
                        <th className="py-1">Eye</th>
                        <th className="py-1">SPH</th>
                        <th className="py-1">CYL</th>
                        <th className="py-1">AXIS</th>
                        <th className="py-1">ADD</th>
                        <th className="py-1">PD</th>
                        <th className="py-1">Lens Type</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-purple-100">
                        <td className="font-bold">RIGHT (OD)</td>
                        <td>{invoice.opticalPrescription.sphRight || '0.00'}</td>
                        <td>{invoice.opticalPrescription.cylRight || '0.00'}</td>
                        <td>{invoice.opticalPrescription.axisRight || '-'}</td>
                        <td>{invoice.opticalPrescription.addRight || '-'}</td>
                        <td rowSpan={2} className="align-middle font-bold">{invoice.opticalPrescription.pd || '64mm'}</td>
                        <td rowSpan={2} className="align-middle font-bold text-purple-700">{invoice.opticalPrescription.lensType}</td>
                      </tr>
                      <tr>
                        <td className="font-bold">LEFT (OS)</td>
                        <td>{invoice.opticalPrescription.sphLeft || '0.00'}</td>
                        <td>{invoice.opticalPrescription.cylLeft || '0.00'}</td>
                        <td>{invoice.opticalPrescription.axisLeft || '-'}</td>
                        <td>{invoice.opticalPrescription.addLeft || '-'}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              {/* Items Table */}
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b-2 border-slate-900 text-[11px] font-bold text-slate-700 uppercase">
                    <th className="py-2">#</th>
                    <th className="py-2">Item Particulars</th>
                    <th className="py-2 text-center">HSN/Code</th>
                    <th className="py-2 text-center">Qty</th>
                    <th className="py-2 text-right">Price</th>
                    <th className="py-2 text-right">GST %</th>
                    <th className="py-2 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {invoice.items.map((item, idx) => (
                    <tr key={idx}>
                      <td className="py-2 text-slate-400 font-mono">{idx + 1}</td>
                      <td className="py-2 font-bold text-slate-900">{item.name}</td>
                      <td className="py-2 text-center font-mono text-slate-500">{item.productCode}</td>
                      <td className="py-2 text-center font-bold">{item.quantity} {item.unit}</td>
                      <td className="py-2 text-right font-mono">{symbol}{item.unitPrice.toLocaleString()}</td>
                      <td className="py-2 text-right font-mono">{item.gstPercent}%</td>
                      <td className="py-2 text-right font-bold font-mono">{symbol}{item.subtotal.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Summary Totals */}
              <div className="flex justify-between items-start pt-2 border-t border-slate-900">
                <div className="space-y-4 max-w-xs">
                  <div className="flex items-center gap-4">
                    <BarcodeCanvas value={invoice.invoiceNo} type="barcode" width={1.2} height={40} />
                    <BarcodeCanvas value={`https://oviyamtech.com/inv/${invoice.invoiceNo}`} type="qrcode" width={1.2} height={60} />
                  </div>
                  <div className="text-[10px] text-slate-400 leading-tight">
                    * Terms: Goods once sold cannot be returned without original cash receipt. Subject to local jurisdiction.
                  </div>
                </div>

                <div className="w-64 space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal:</span>
                    <span className="font-mono">{symbol}{invoice.subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>CGST (9%):</span>
                    <span className="font-mono">{symbol}{invoice.cgstTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>SGST (9%):</span>
                    <span className="font-mono">{symbol}{invoice.sgstTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 border-b pb-1">
                    <span>Round Off:</span>
                    <span className="font-mono">{symbol}{invoice.roundOff}</span>
                  </div>
                  <div className="flex justify-between font-black text-sm text-slate-900 pt-1">
                    <span>Grand Total:</span>
                    <span className="font-mono text-indigo-700">{symbol}{invoice.netTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="text-center text-[10px] text-slate-400 border-t pt-3">
                Thank you for your business! Powered by Oviyam Billing Pro.
              </div>
            </div>
          ) : (
            /* 80mm THERMAL RECEIPT FORMAT */
            <div className="max-w-[300px] mx-auto text-[11px] font-mono leading-tight space-y-3 p-2 bg-slate-50 border border-slate-300">
              <div className="text-center space-y-1 border-b border-dashed pb-2">
                <div className="font-extrabold text-sm uppercase">{company.name}</div>
                <div>{company.address}</div>
                <div>Ph: {company.phone}</div>
                <div>GSTIN: {company.taxId}</div>
              </div>

              <div className="space-y-0.5 text-[10px] border-b border-dashed pb-2">
                <div>BILL NO: <span className="font-bold">{invoice.invoiceNo}</span></div>
                <div>DATE: {invoice.date} {invoice.time}</div>
                <div>CUST: {invoice.customerName} ({invoice.customerPhone})</div>
                <div>PAY MODE: <span className="font-bold">{invoice.paymentMethod}</span></div>
              </div>

              <table className="w-full text-left text-[10px] border-b border-dashed pb-2">
                <thead>
                  <tr className="border-b">
                    <th>ITEM</th>
                    <th className="text-center">QTY</th>
                    <th className="text-right">AMT</th>
                  </tr>
                </thead>
                <tbody>
                  {invoice.items.map((it, idx) => (
                    <tr key={idx}>
                      <td className="truncate max-w-[120px]">{it.name}</td>
                      <td className="text-center">{it.quantity}</td>
                      <td className="text-right">{it.subtotal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="space-y-1 text-right text-[10px] border-b border-dashed pb-2">
                <div>Subtotal: {symbol}{invoice.subtotal}</div>
                <div>GST Total: {symbol}{invoice.cgstTotal + invoice.sgstTotal}</div>
                <div className="font-extrabold text-xs">TOTAL: {symbol}{invoice.netTotal}</div>
                <div>Paid: {symbol}{invoice.paidAmount}</div>
              </div>

              <div className="text-center space-y-2 pt-1">
                <div className="flex justify-center">
                  <BarcodeCanvas value={invoice.invoiceNo} type="barcode" width={1} height={30} />
                </div>
                <div className="text-[9px]">Thank You! Visit Again.</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};
