"use client";

import React, { useEffect, useState } from "react";
import { UploadCloud, X, CheckCircle2, Loader2, Send } from "lucide-react";
import { useQuote } from "./QuoteContext";
import { siteConfig } from "@/data/site";

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB per file

const buyerTypes = [
  "Brand / Private Label",
  "Importer / Distributor",
  "Wholesaler",
  "Retailer / Boutique",
  "Buying Agency",
  "Startup / Emerging Brand",
  "Other",
];

const purchaseTimings = [
  "Urgent (within 1 month)",
  "1–3 months",
  "3–6 months",
  "Next season (6+ months)",
  "Just exploring / budgeting",
];

export function RfqForm() {
  const { items, removeItem, clearItems } = useQuote();

  const [today, setToday] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    company: "",
    email: "",
    whatsapp: "",
    serviceType: "OEM (Own Tech Pack)",
    styleCodeOrProduct: "",
    quantityByStyle: "",
    buyerType: "",
    purchaseTiming: "",
    destinationCountry: "",
    incoterm: "FOB",
    targetDelivery: "",
    colors: "",
    sizeBreakdown: "",
    yarnPreference: "",
    message: "",
  });

  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [successRef, setSuccessRef] = useState<string | null>(null);

  useEffect(() => {
    setToday(new Date().toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    if (items.length > 0 && !form.styleCodeOrProduct.trim()) {
      setForm((prev) => ({
        ...prev,
        styleCodeOrProduct: items.map((i) => i.code).join(", "),
      }));
    }
  }, [items, form.styleCodeOrProduct]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    if (!e.target.files) return;
    const incoming = Array.from(e.target.files);
    const oversized = incoming.find((f) => f.size > MAX_FILE_BYTES);
    if (oversized) {
      setFileError(`"${oversized.name}" exceeds the 10 MB limit.`);
      e.target.value = "";
      return;
    }
    setFiles((prev) => [...prev, ...incoming].slice(0, 5));
  };

  const removeFile = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});

    try {
      const res = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          selectedStyles: items.map((i) => `${i.code} - ${i.name}`),
          attachmentNames: files.map((f) => f.name),
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        setError(data.error ?? "Please check your inputs and try again.");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      setSuccessRef(data.referenceId);
      clearItems();
    } catch {
      setError("Network error. Please try again or email us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  if (successRef) {
    return (
      <div className="rounded-sm border border-sage/40 bg-surface-elevated p-8 text-center sm:p-10">
        <CheckCircle2 className="mx-auto h-12 w-12 text-sage" />
        <h2 className="mt-4 font-display text-2xl font-semibold text-foreground">
          RFQ Submitted Successfully
        </h2>
        <p className="mt-2 text-sm text-muted">
          Reference ID: <strong className="text-foreground">{successRef}</strong>
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          Thank you for reaching out. Our merchandising team reviews every
          request personally and responds within 1 business day with pricing and
          sampling lead times.
        </p>
        <button
          type="button"
          onClick={() => {
            setSuccessRef(null);
            setFiles([]);
            setForm((prev) => ({
              ...prev,
              quantityByStyle: "",
              message: "",
            }));
          }}
          className="mt-6 rounded-sm border border-border px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-foreground hover:border-foreground"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-sm border border-border-subtle bg-surface-elevated p-6 sm:p-8"
      noValidate
    >
      {items.length > 0 && (
        <div className="rounded-sm border border-border bg-surface p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Attached Reference Styles ({items.length})
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {items.map((item) => (
              <span
                key={item.slug}
                className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface-elevated px-2.5 py-1 text-xs text-foreground"
              >
                <span className="font-semibold">{item.code}</span>
                <span className="max-w-[160px] truncate text-muted">{item.name}</span>
                <button
                  type="button"
                  onClick={() => removeItem(item.slug)}
                  className="text-muted hover:text-foreground"
                  aria-label={`Remove ${item.code}`}
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-sm border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
            Full Name / Company *
          </label>
          <input
            id="fullName"
            name="fullName"
            required
            value={form.fullName}
            onChange={handleChange}
            placeholder="Name / company"
            className="mt-1.5 w-full rounded-sm border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-foreground focus:outline-none"
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.fullName[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
            Work Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-sm border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-foreground focus:outline-none"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.email[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="whatsapp" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
            WhatsApp / Phone
          </label>
          <input
            id="whatsapp"
            name="whatsapp"
            value={form.whatsapp}
            onChange={handleChange}
            placeholder="+880 17XX-XXXXXX"
            className="mt-1.5 w-full rounded-sm border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-foreground focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="serviceType" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
            Development Type
          </label>
          <select
            id="serviceType"
            name="serviceType"
            value={form.serviceType}
            onChange={handleChange}
            className="mt-1.5 w-full rounded-sm border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-foreground focus:outline-none"
          >
            <option value="OEM (Own Tech Pack)">OEM (Own Tech Pack / Sample)</option>
            <option value="ODM (Reference Style)">ODM (Adapt Reference Style)</option>
            <option value="Private Label Program">Private Label Program</option>
          </select>
        </div>

        <div>
          <label htmlFor="styleCodeOrProduct" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
            Style Code or Product
          </label>
          <input
            id="styleCodeOrProduct"
            name="styleCodeOrProduct"
            value={form.styleCodeOrProduct}
            onChange={handleChange}
            placeholder="e.g. W01, W02 or custom sweater"
            className="mt-1.5 w-full rounded-sm border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-foreground focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="quantityByStyle" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
            Quantity by Style *
          </label>
          <input
            id="quantityByStyle"
            name="quantityByStyle"
            required
            value={form.quantityByStyle}
            onChange={handleChange}
            placeholder="e.g. W01: 300 pcs; W02: 300 pcs"
            className="mt-1.5 w-full rounded-sm border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-foreground focus:outline-none"
          />
          {fieldErrors.quantityByStyle && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.quantityByStyle[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="buyerType" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
            Buyer Type
          </label>
          <select
            id="buyerType"
            name="buyerType"
            value={form.buyerType}
            onChange={handleChange}
            className="mt-1.5 w-full rounded-sm border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-foreground focus:outline-none"
          >
            <option value="">Select</option>
            {buyerTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="purchaseTiming" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
            Expected Purchase Timing
          </label>
          <select
            id="purchaseTiming"
            name="purchaseTiming"
            value={form.purchaseTiming}
            onChange={handleChange}
            className="mt-1.5 w-full rounded-sm border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-foreground focus:outline-none"
          >
            <option value="">Select</option>
            {purchaseTimings.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="destinationCountry" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
            Destination Country / Port *
          </label>
          <input
            id="destinationCountry"
            name="destinationCountry"
            required
            value={form.destinationCountry}
            onChange={handleChange}
            placeholder="e.g. Belgium / Chattogram FOB"
            className="mt-1.5 w-full rounded-sm border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-foreground focus:outline-none"
          />
          {fieldErrors.destinationCountry && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.destinationCountry[0]}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="incoterm" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
              Incoterm
            </label>
            <select
              id="incoterm"
              name="incoterm"
              value={form.incoterm}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-sm border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-foreground focus:outline-none"
            >
              {siteConfig.incoterms.map((term) => (
                <option key={term} value={term}>
                  {term}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="targetDelivery" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
              Target Delivery Date
            </label>
            <input
              id="targetDelivery"
              name="targetDelivery"
              type="date"
              min={today || undefined}
              value={form.targetDelivery}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-sm border border-border bg-background px-2.5 py-2.5 text-sm text-foreground focus:border-foreground focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="colors" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
            Colors / Pantone Shades
          </label>
          <input
            id="colors"
            name="colors"
            value={form.colors}
            onChange={handleChange}
            placeholder="e.g. Cream, Charcoal, Camel"
            className="mt-1.5 w-full rounded-sm border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-foreground focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="sizeBreakdown" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
            Size Range / Breakdown
          </label>
          <input
            id="sizeBreakdown"
            name="sizeBreakdown"
            value={form.sizeBreakdown}
            onChange={handleChange}
            placeholder="e.g. XS–XL (ratio 1:2:2:2:1)"
            className="mt-1.5 w-full rounded-sm border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-foreground focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="yarnPreference" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
          Yarn Composition / Target Price Point
        </label>
        <input
          id="yarnPreference"
          name="yarnPreference"
          value={form.yarnPreference}
          onChange={handleChange}
          placeholder="e.g. 100% merino wool 12G, or cashmere blend under $28 FOB"
          className="mt-1.5 w-full rounded-sm border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
          Other Requirements &amp; Project Details
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="Yarn composition, garment weight, labels, packaging or other requirements..."
          className="mt-1.5 w-full rounded-sm border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <div>
        <span className="block text-xs font-semibold uppercase tracking-wider text-foreground">
          Tech Pack / Reference File (Optional · max 10 MB)
        </span>
        <label className="mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-sm border border-dashed border-border bg-surface px-4 py-6 text-center transition-colors hover:border-foreground">
          <UploadCloud className="h-6 w-6 text-accent" />
          <span className="mt-2 text-xs font-medium text-foreground">
            Click to select files (JPG, PNG, WebP, PDF, DOCX, XLS, XLSX · max 5)
          </span>
          <span className="mt-0.5 text-[11px] text-muted">
            Selected files are included when you submit this inquiry.
          </span>
          <input
            type="file"
            multiple
            accept=".jpg,.jpeg,.png,.webp,.pdf,.docx,.xls,.xlsx"
            onChange={handleFiles}
            className="sr-only"
          />
        </label>

        {fileError && <p className="mt-1.5 text-xs text-red-700">{fileError}</p>}

        {files.length > 0 && (
          <ul className="mt-2.5 flex flex-wrap gap-2">
            {files.map((file, idx) => (
              <li
                key={`${file.name}-${idx}`}
                className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-background px-2.5 py-1 text-xs text-foreground"
              >
                <span className="max-w-[200px] truncate">{file.name}</span>
                <button
                  type="button"
                  onClick={() => removeFile(idx)}
                  className="text-muted hover:text-foreground"
                  aria-label={`Remove ${file.name}`}
                >
                  <X className="h-3 w-3" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-foreground px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-background transition-colors hover:bg-accent disabled:opacity-60 sm:w-auto"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending Inquiry...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit Request for Quotation
          </>
        )}
      </button>
    </form>
  );
}
