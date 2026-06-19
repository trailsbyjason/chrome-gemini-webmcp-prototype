/** Product screen templates with declarative WebMCP tool markers (prototype). */
window.PRODUCT_SCREENS = {
  portal: {
    html: `<div class="product-screen portal-screen">
      <div class="product-sidebar">
        <div class="product-logo">Zoho</div>
        <nav class="product-nav">
          <span class="nav-item">Home</span>
          <span class="nav-item">Books</span>
          <span class="nav-item">CRM</span>
        </nav>
      </div>
      <div class="product-main">
        <h2>Welcome back</h2>
        <p class="product-sub">Select an app or ask Gemini to get started.</p>
        <div class="app-cards">
          <div class="app-card"><span>📚</span> Zoho Books</div>
          <div class="app-card"><span>🤝</span> Zoho CRM</div>
        </div>
      </div>
    </div>`,
  },

  overdueInvoices: {
    html: `<div class="books-app" id="booksOverdueScreen">
      <aside class="books-sidebar">
        <div class="books-sidebar-head">
          <button class="books-menu-btn" aria-label="Menu">☰</button>
          <span class="books-brand">Books</span>
        </div>
        <nav class="books-nav">
          <div class="books-nav-item">Home</div>
          <div class="books-nav-item">Items</div>
          <div class="books-nav-group open">
            <div class="books-nav-item group-title">Sales</div>
            <div class="books-nav-sub">
              <div class="books-nav-item sub">Customers</div>
              <div class="books-nav-item sub">Quotes</div>
              <div class="books-nav-item sub active">Invoices <span class="nav-plus">+</span></div>
              <div class="books-nav-item sub">Recurring Invoices</div>
              <div class="books-nav-item sub">Payments Received</div>
              <div class="books-nav-item sub">Credit Notes</div>
            </div>
          </div>
          <div class="books-nav-item">Purchases</div>
          <div class="books-nav-item">Time Tracking</div>
          <div class="books-nav-item">Banking</div>
          <div class="books-nav-item">Filing &amp; Compliance</div>
          <div class="books-nav-item">Accountant</div>
          <div class="books-nav-item">Reports</div>
          <div class="books-nav-item">Documents</div>
        </nav>
        <div class="books-apps">
          <div class="books-apps-label">APPS</div>
          <div class="books-nav-item sub">Zoho Payroll</div>
        </div>
      </aside>

      <div class="books-workspace">
        <header class="books-topbar">
          <button class="books-history-btn" aria-label="History">🕐</button>
          <div class="books-topbar-search">
            <svg viewBox="0 0 24 24" width="14" height="14"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 16l4 4" stroke="currentColor" stroke-width="2"/></svg>
            <span>Search in Invoices ( / )</span>
          </div>
          <div class="books-topbar-right">
            <span class="books-trial">Your premium trial pla… <a href="#">Subscribe</a></span>
            <span class="books-user">Jason ▾</span>
            <button class="books-icon-btn books-add-btn">+</button>
            <button class="books-icon-btn">🔔</button>
            <button class="books-icon-btn">⚙</button>
            <span class="books-avatar">J</span>
          </div>
        </header>

        <div class="books-page books-list-page">
          <div class="books-list-header">
            <h1 class="books-list-title" id="overdueFilter">
              Overdue Invoices <span class="books-chevron">▾</span>
            </h1>
            <div class="books-list-actions">
              <button type="button" class="books-btn books-btn-primary">+ New ▾</button>
              <button type="button" class="books-icon-btn">⋯</button>
            </div>
          </div>

          <form class="webmcp-form books-list-form" id="overdueForm"
            toolname="list-overdue-invoices"
            tooldescription="Lists all invoices that are past their due date, including customer name, amount, and balance due.">

            <div class="books-table-toolbar">
              <button type="button" class="books-filter-btn" aria-label="Filter">⧩</button>
              <input type="checkbox" class="books-master-check" aria-label="Select all" disabled />
            </div>

            <div class="books-table-wrap">
              <table class="books-data-table" id="invoiceTable">
                <thead>
                  <tr>
                    <th class="col-check"></th>
                    <th>DATE</th>
                    <th>INVOICE#</th>
                    <th>ORDER NUMBER</th>
                    <th>CUSTOMER NAME</th>
                    <th>STATUS</th>
                    <th>DUE DATE</th>
                    <th class="col-right">AMOUNT</th>
                    <th class="col-right">BALANCE DUE</th>
                  </tr>
                </thead>
                <tbody>
                  <tr data-invoice="INV-1042">
                    <td><input type="checkbox" disabled /></td>
                    <td>17 May 2026</td>
                    <td><a class="books-link" href="#">INV-1042</a></td>
                    <td></td>
                    <td>ABC Traders</td>
                    <td><span class="books-status overdue">OVERDUE</span></td>
                    <td>17 May 2026</td>
                    <td class="col-right">₹85,000.00</td>
                    <td class="col-right">₹85,000.00</td>
                  </tr>
                  <tr data-invoice="INV-1038">
                    <td><input type="checkbox" disabled /></td>
                    <td>31 May 2026</td>
                    <td><a class="books-link" href="#">INV-1038</a></td>
                    <td></td>
                    <td>Zenith Corp</td>
                    <td><span class="books-status overdue">OVERDUE</span></td>
                    <td>31 May 2026</td>
                    <td class="col-right">₹52,500.00</td>
                    <td class="col-right">₹52,500.00</td>
                  </tr>
                  <tr data-invoice="INV-1031">
                    <td><input type="checkbox" disabled /></td>
                    <td>4 May 2026</td>
                    <td><a class="books-link" href="#">INV-1031</a></td>
                    <td>PO-8821</td>
                    <td>Metro Supplies</td>
                    <td><span class="books-status overdue">OVERDUE</span></td>
                    <td>4 May 2026</td>
                    <td class="col-right">₹41,000.00</td>
                    <td class="col-right">₹41,000.00</td>
                  </tr>
                  <tr data-invoice="INV-1029">
                    <td><input type="checkbox" disabled /></td>
                    <td>6 Jun 2026</td>
                    <td><a class="books-link" href="#">INV-1029</a></td>
                    <td></td>
                    <td>Green Fields</td>
                    <td><span class="books-status overdue">OVERDUE</span></td>
                    <td>6 Jun 2026</td>
                    <td class="col-right">₹40,000.00</td>
                    <td class="col-right">₹40,000.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </form>
        </div>
      </div>
    </div>`,
  },

  createInvoice: {
    html: `<div class="books-app" id="booksInvoiceScreen">
      <aside class="books-sidebar">
        <div class="books-sidebar-head">
          <button class="books-menu-btn" aria-label="Menu">☰</button>
          <span class="books-brand">Books</span>
        </div>
        <nav class="books-nav">
          <div class="books-nav-item">Home</div>
          <div class="books-nav-item">Items</div>
          <div class="books-nav-group open">
            <div class="books-nav-item group-title">Sales</div>
            <div class="books-nav-sub">
              <div class="books-nav-item sub">Customers</div>
              <div class="books-nav-item sub">Quotes</div>
              <div class="books-nav-item sub active">Invoices <span class="nav-plus">+</span></div>
              <div class="books-nav-item sub">Recurring Invoices</div>
              <div class="books-nav-item sub">Payments Received</div>
              <div class="books-nav-item sub">Credit Notes</div>
            </div>
          </div>
          <div class="books-nav-item">Purchases</div>
          <div class="books-nav-item">Time Tracking</div>
          <div class="books-nav-item">Banking</div>
          <div class="books-nav-item">Filing &amp; Compliance</div>
          <div class="books-nav-item">Accountant</div>
          <div class="books-nav-item">Reports</div>
          <div class="books-nav-item">Documents</div>
        </nav>
        <div class="books-apps">
          <div class="books-apps-label">APPS</div>
          <div class="books-nav-item sub">Zoho Payroll</div>
        </div>
      </aside>

      <div class="books-workspace">
        <header class="books-topbar">
          <button class="books-history-btn" aria-label="History">🕐</button>
          <div class="books-topbar-search">
            <svg viewBox="0 0 24 24" width="14" height="14"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 16l4 4" stroke="currentColor" stroke-width="2"/></svg>
            <span>Search in Invoices ( / )</span>
          </div>
          <div class="books-topbar-right">
            <span class="books-trial">Your premium trial pla… <a href="#">Subscribe</a></span>
            <span class="books-user">Jason ▾</span>
            <button class="books-icon-btn books-add-btn">+</button>
            <button class="books-icon-btn">🔔</button>
            <button class="books-icon-btn">⚙</button>
            <span class="books-avatar">J</span>
          </div>
        </header>

        <div class="books-page">
          <div class="books-page-toolbar">
            <div class="books-page-title">
              <span class="books-doc-icon">📄</span>
              <h1>New Invoice</h1>
            </div>
            <div class="books-page-tools">
              <button class="books-icon-btn" aria-label="Settings">⚙</button>
              <button class="books-icon-btn" aria-label="Close">✕</button>
            </div>
          </div>

          <form class="webmcp-form books-invoice-form" id="invoiceForm"
            toolname="create-gst-invoice"
            tooldescription="Creates a GST invoice for a customer with line items, tax rate, and saves as draft or sent.">

            <div class="books-form-body">
              <div class="books-field required">
                <label>Customer Name<span class="req">*</span></label>
                <div class="books-input-search">
                  <input type="text" id="fieldCustomer" placeholder="Select or add a customer" value="" readonly />
                  <button type="button" class="books-search-btn" tabindex="-1">🔍</button>
                </div>
              </div>

              <div class="books-field-row">
                <div class="books-field required">
                  <label>Invoice#<span class="req">*</span></label>
                  <div class="books-input-icon">
                    <input type="text" id="fieldInvoiceNumber" value="INV-000001" readonly />
                    <span class="books-inline-icon">⚙</span>
                  </div>
                </div>
                <div class="books-field">
                  <label>Order Number</label>
                  <input type="text" id="fieldOrderNumber" value="" readonly />
                </div>
              </div>

              <div class="books-field-row triple">
                <div class="books-field required">
                  <label>Invoice Date<span class="req">*</span></label>
                  <input type="text" id="fieldInvoiceDate" value="19 Jun 2026" readonly />
                </div>
                <div class="books-field">
                  <label>Terms</label>
                  <select id="fieldTerms" disabled>
                    <option selected>Due on Receipt</option>
                    <option>Net 15</option>
                    <option>Net 30</option>
                  </select>
                </div>
                <div class="books-field">
                  <label>Due Date</label>
                  <input type="text" id="fieldDueDate" value="19 Jun 2026" readonly />
                </div>
              </div>

              <div class="books-field-row">
                <div class="books-field">
                  <label>Accounts Receivable <span class="books-help">?</span></label>
                  <select id="fieldAccountsReceivable" disabled>
                    <option selected>Accounts Receivable</option>
                  </select>
                </div>
                <div class="books-field">
                  <label>Salesperson</label>
                  <select id="fieldSalesperson" disabled>
                    <option selected>Select or Add Salesperson</option>
                  </select>
                </div>
              </div>

              <div class="books-field">
                <label>Subject <span class="books-help">?</span></label>
                <textarea id="fieldSubject" rows="2" placeholder="Let your customer know what this Invoice is for" readonly></textarea>
              </div>

              <div class="books-line-items">
                <table class="books-items-table">
                  <thead>
                    <tr>
                      <th>Item Details</th>
                      <th>Qty</th>
                      <th>Rate</th>
                      <th>Tax</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr id="lineItemRow">
                      <td><input type="text" id="fieldItem" value="" placeholder="Type or click to select an item" readonly /></td>
                      <td><input type="text" id="fieldQty" value="1" readonly class="narrow" /></td>
                      <td><input type="text" id="fieldRate" value="" readonly class="narrow" /></td>
                      <td><input type="text" id="fieldTax" value="GST 18%" readonly class="narrow" /></td>
                      <td><input type="text" id="fieldAmount" value="" readonly class="narrow" /></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <footer class="books-form-footer">
              <div class="books-footer-actions">
                <button type="button" class="books-btn books-btn-secondary" id="saveInvoiceBtn" disabled>Save as Draft</button>
                <button type="button" class="books-btn books-btn-primary" disabled>Save and Send ▾</button>
                <button type="button" class="books-btn books-btn-secondary">Cancel</button>
              </div>
              <div class="books-footer-meta">
                <a class="books-recurring" href="#">↻ Make Recurring</a>
                <div class="books-totals">
                  <div>Total Amount: <strong id="fieldTotal">₹ 0.00</strong></div>
                  <div class="books-qty">Total Quantity: <span id="fieldTotalQty">0</span></div>
                </div>
              </div>
            </footer>
          </form>
        </div>
      </div>
    </div>`,
  },

  createOpportunity: {
    html: `<div class="crm-app" id="crmOpportunityScreen">
      <aside class="crm-sidebar">
        <div class="crm-sidebar-top">
          <div class="crm-brand">
            <span class="crm-brand-icon">◇</span>
            <span class="crm-brand-text">CRM</span>
          </div>
          <button class="crm-collapse" aria-label="Collapse">‹</button>
        </div>
        <nav class="crm-sidebar-nav">
          <a class="crm-nav-link">Home</a>
          <a class="crm-nav-link">Reports</a>
        </nav>
        <div class="crm-modules">
          <div class="crm-modules-search">
            <input type="text" placeholder="Search" readonly />
          </div>
          <ul class="crm-module-list">
            <li>Feeds</li>
            <li>Leads</li>
            <li>Accounts</li>
            <li>Contacts</li>
            <li class="active">Deals</li>
            <li>Tasks</li>
            <li>Meetings</li>
            <li>Calls</li>
            <li>Campaigns</li>
            <li>Visits</li>
            <li>Documents</li>
            <li>Projects</li>
          </ul>
        </div>
      </aside>

      <div class="crm-workspace">
        <header class="crm-topbar">
          <span class="crm-module-title">Deals</span>
          <div class="crm-topbar-search">
            <svg viewBox="0 0 24 24" width="14" height="14"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 16l4 4" stroke="currentColor" stroke-width="2"/></svg>
            <span>Search records</span>
          </div>
          <div class="crm-topbar-actions">
            <button class="crm-icon-btn crm-add-btn">+</button>
            <button class="crm-icon-btn">🔔</button>
            <button class="crm-icon-btn">📅</button>
            <button class="crm-icon-btn">🧩</button>
            <button class="crm-icon-btn">⚙</button>
            <span class="crm-avatar">P</span>
          </div>
        </header>

        <div class="crm-page">
          <div class="crm-page-header">
            <div class="crm-page-title">
              <h1>Create Deal</h1>
              <a class="crm-layout-link">Edit Page Layout</a>
            </div>
            <div class="crm-page-actions">
              <button type="button" class="crm-btn crm-btn-secondary">Cancel</button>
              <button type="button" class="crm-btn crm-btn-secondary">Save and New</button>
              <button type="button" class="crm-btn crm-btn-primary" id="saveOppBtn" disabled>Save</button>
            </div>
          </div>

          <form class="webmcp-form crm-deal-form" id="opportunityForm"
            toolname="create-opportunity"
            tooldescription="Creates a new sales deal with account name, deal title, stage, amount, and closing date.">

            <section class="crm-section">
              <h2 class="crm-section-title">Deal Information</h2>
              <div class="crm-form-grid">
                <div class="crm-field">
                  <label>Deal Owner</label>
                  <div class="crm-input-wrap">
                    <select id="fieldDealOwner" disabled>
                      <option selected>Prabu Raj</option>
                    </select>
                    <span class="crm-field-icon">👤</span>
                  </div>
                </div>
                <div class="crm-field">
                  <label>Amount</label>
                  <div class="crm-input-wrap crm-input-prefix">
                    <span class="prefix">$</span>
                    <input type="text" id="fieldOppAmount" value="" readonly />
                    <span class="crm-field-icon crm-info">i</span>
                  </div>
                </div>

                <div class="crm-field required">
                  <label>Deal Name</label>
                  <input type="text" id="fieldDealName" value="" readonly />
                </div>
                <div class="crm-field required">
                  <label>Closing Date</label>
                  <input type="text" id="fieldClosingDate" placeholder="MMM D, YYYY" value="" readonly />
                </div>

                <div class="crm-field required">
                  <label>Account Name</label>
                  <div class="crm-input-wrap">
                    <input type="text" id="fieldAccount" value="" readonly />
                    <span class="crm-field-icon">🏢</span>
                  </div>
                </div>
                <div class="crm-field required">
                  <label>Stage</label>
                  <select id="fieldStage" disabled>
                    <option value="Qualification" selected>Qualification</option>
                    <option>Needs Analysis</option>
                    <option>Proposal</option>
                  </select>
                </div>

                <div class="crm-field">
                  <label>Type</label>
                  <select id="fieldType" disabled>
                    <option selected>-None-</option>
                    <option>New Business</option>
                  </select>
                </div>
                <div class="crm-field">
                  <label>Probability (%)</label>
                  <input type="text" id="fieldProbability" value="10" readonly />
                </div>

                <div class="crm-field">
                  <label>Next Step</label>
                  <input type="text" id="fieldNextStep" value="" readonly />
                </div>
                <div class="crm-field">
                  <label>Expected Revenue</label>
                  <div class="crm-input-wrap crm-input-prefix">
                    <span class="prefix">$</span>
                    <input type="text" id="fieldExpectedRevenue" value="" readonly />
                    <span class="crm-field-icon">🔒</span>
                  </div>
                </div>

                <div class="crm-field">
                  <label>Lead Source</label>
                  <select id="fieldLeadSource" disabled>
                    <option selected>-None-</option>
                    <option>Web</option>
                    <option>Referral</option>
                  </select>
                </div>
                <div class="crm-field">
                  <label>Campaign Source</label>
                  <div class="crm-input-wrap">
                    <input type="text" id="fieldCampaignSource" value="" readonly />
                    <span class="crm-field-icon">📣</span>
                  </div>
                </div>

                <div class="crm-field">
                  <label>Contact Name</label>
                  <div class="crm-input-wrap">
                    <input type="text" id="fieldContact" value="" readonly />
                    <span class="crm-field-icon">👤</span>
                  </div>
                </div>
              </div>
            </section>

            <section class="crm-section">
              <h2 class="crm-section-title">Description Information</h2>
              <div class="crm-field full">
                <label>Description</label>
                <textarea id="fieldDescription" rows="3" readonly placeholder="Enter deal description…"></textarea>
              </div>
            </section>
          </form>
        </div>
      </div>
    </div>`,
  },
};
