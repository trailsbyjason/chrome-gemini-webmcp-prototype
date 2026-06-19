/**
 * WebMCP flow definitions (prototype).
 * Tool naming follows Chrome best practices: single-purpose verbs, clear descriptions.
 * @see https://developer.chrome.com/docs/ai/webmcp/best-practices
 */
window.WEBMCP_FLOWS = {
  'Show overdue invoices': {
    tabTitle: 'Overdue Invoices — Zoho Books',
    url: 'books.zoho.in/invoices?status=overdue',
    screen: 'overdueInvoices',
    intro: 'Opening Zoho Books in a new tab and discovering WebMCP tools on the page…',
    tool: {
      name: 'list-overdue-invoices',
      description: 'Lists all invoices past their due date.',
      params: { status: 'overdue' },
    },
    execute(pageEl) {
      const form = pageEl.querySelector('#overdueForm');
      const filter = pageEl.querySelector('#overdueFilter');
      const filterBtn = pageEl.querySelector('.books-filter-btn');
      if (filter) filter.classList.add('webmcp-active');
      if (filterBtn) filterBtn.classList.add('webmcp-active');
      if (form) form.classList.add('webmcp-running');
      return new Promise((resolve) => {
        setTimeout(() => {
          pageEl.querySelectorAll('#invoiceTable tbody tr').forEach((row, i) => {
            setTimeout(() => row.classList.add('webmcp-highlight'), i * 120);
          });
          setTimeout(() => {
            if (form) form.classList.remove('webmcp-running');
            if (form) form.classList.add('webmcp-done');
            resolve({
              count: 4,
              total: '₹2,18,500',
              rows: [
                'INV-1042 — ABC Traders — ₹85,000 (due 17 May 2026)',
                'INV-1038 — Zenith Corp — ₹52,500 (due 31 May 2026)',
                'INV-1031 — Metro Supplies — ₹41,000 (due 4 May 2026)',
                'INV-1029 — Green Fields — ₹40,000 (due 6 Jun 2026)',
              ],
            });
          }, 700);
        }, 400);
      });
    },
    formatResult(data) {
      return `<strong>${data.count} overdue invoices</strong> found (total ${data.total}):<ul>${data.rows.map((r) => `<li>${r}</li>`).join('')}</ul><span class="webmcp-source">via <code>list-overdue-invoices</code> on books.zoho.in</span>`;
    },
  },

  'Create GST invoice for ABC Traders': {
    tabTitle: 'New Invoice — Zoho Books',
    url: 'books.zoho.in/invoices/new',
    screen: 'createInvoice',
    intro: 'Opening Zoho Books invoice form. Gemini will use the <code>create-gst-invoice</code> WebMCP tool.',
    tool: {
      name: 'create-gst-invoice',
      description: 'Creates a GST invoice for a customer.',
      params: { customer: 'ABC Traders', item: 'IT Support — Monthly retainer', amount: 50000 },
    },
    execute(pageEl) {
      const form = pageEl.querySelector('#invoiceForm');
      const fields = {
        fieldCustomer: 'ABC Traders',
        fieldInvoiceNumber: 'INV-000047',
        fieldSubject: 'IT Support — Monthly retainer (GST 18%)',
        fieldItem: 'IT Support — Monthly retainer',
        fieldRate: '50,000.00',
        fieldAmount: '50,000.00',
      };
      if (form) form.classList.add('webmcp-running');
      return new Promise((resolve) => {
        const keys = Object.keys(fields);
        keys.forEach((id, i) => {
          setTimeout(() => {
            const el = pageEl.querySelector(`#${id}`);
            if (el) {
              el.value = fields[id];
              el.closest('.books-field, td')?.classList.add('webmcp-highlight');
            }
          }, i * 200);
        });
        setTimeout(() => {
          const total = pageEl.querySelector('#fieldTotal');
          const qty = pageEl.querySelector('#fieldTotalQty');
          if (total) total.textContent = '₹ 59,000.00';
          if (qty) qty.textContent = '1';
          const row = pageEl.querySelector('#lineItemRow');
          if (row) row.classList.add('webmcp-highlight');
          const btn = pageEl.querySelector('#saveInvoiceBtn');
          if (btn) {
            btn.disabled = false;
            btn.classList.add('webmcp-active');
            btn.textContent = 'Draft Saved ✓';
          }
          if (form) {
            form.classList.remove('webmcp-running');
            form.classList.add('webmcp-done');
          }
          resolve({ invoiceId: 'INV-000047', customer: 'ABC Traders', total: '₹59,000' });
        }, keys.length * 200 + 500);
      });
    },
    formatResult(data) {
      return `GST invoice draft created for <strong>${data.customer}</strong>:<br><br>• Invoice: ${data.invoiceId}<br>• Item: IT Support — Monthly retainer<br>• Total (incl. 18% GST): <strong>${data.total}</strong><br><br><span class="webmcp-source">via <code>create-gst-invoice</code> on books.zoho.in</span>`;
    },
  },

  'New IT opportunity — ABC Manufacturing': {
    tabTitle: 'Create Deal — Zoho CRM',
    url: 'crm.zoho.in/deals/new',
    screen: 'createOpportunity',
    intro: 'Opening Zoho CRM Create Deal page. Registering <code>create-opportunity</code> WebMCP tool…',
    tool: {
      name: 'create-opportunity',
      description: 'Creates a new sales deal with account name, deal title, stage, amount, and closing date.',
      params: {
        account: 'ABC Manufacturing',
        dealName: 'IT Infrastructure Upgrade',
        stage: 'Qualification',
        amount: '1200000',
        contact: 'Rajesh Kumar',
        closingDate: 'Sep 30, 2026',
      },
    },
    execute(pageEl) {
      const form = pageEl.querySelector('#opportunityForm');
      const fields = {
        fieldDealName: 'IT Infrastructure Upgrade',
        fieldAccount: 'ABC Manufacturing',
        fieldOppAmount: '1,200,000',
        fieldClosingDate: 'Sep 30, 2026',
        fieldContact: 'Rajesh Kumar',
        fieldNextStep: 'Schedule discovery call',
        fieldExpectedRevenue: '120,000',
        fieldDescription: 'Enterprise IT infrastructure upgrade — servers, networking, and support SLA.',
      };
      if (form) form.classList.add('webmcp-running');
      return new Promise((resolve) => {
        const keys = Object.keys(fields);
        keys.forEach((id, i) => {
          setTimeout(() => {
            const el = pageEl.querySelector(`#${id}`);
            if (el) {
              el.value = fields[id];
              el.closest('.crm-field')?.classList.add('webmcp-highlight');
            }
          }, i * 180);
        });
        setTimeout(() => {
          const leadSource = pageEl.querySelector('#fieldLeadSource');
          if (leadSource) {
            leadSource.value = 'Referral';
            leadSource.closest('.crm-field')?.classList.add('webmcp-highlight');
          }
          const btn = pageEl.querySelector('#saveOppBtn');
          if (btn) {
            btn.disabled = false;
            btn.classList.add('webmcp-active');
            btn.textContent = 'Saved ✓';
          }
          if (form) {
            form.classList.remove('webmcp-running');
            form.classList.add('webmcp-done');
          }
          resolve({
            dealId: 'DEAL-2091',
            account: 'ABC Manufacturing',
            dealName: 'IT Infrastructure Upgrade',
            value: '$1,200,000',
            stage: 'Qualification',
            contact: 'Rajesh Kumar',
          });
        }, keys.length * 180 + 500);
      });
    },
    formatResult(data) {
      return `Deal saved for <strong>${data.account}</strong>:<br><br>• ${data.dealId} — ${data.dealName}<br>• Stage: ${data.stage}<br>• Amount: <strong>${data.value}</strong><br>• Contact: ${data.contact}<br>• Closing: Sep 30, 2026<br><br><span class="webmcp-source">via <code>create-opportunity</code> on crm.zoho.in</span>`;
    },
  },
};
