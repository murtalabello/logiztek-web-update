"""Builds the site's index.html from template.html + site.js + the service data below.

Usage (from the repo root):   python3 tools/site-build/build.py
Then commit both the changed source here and the regenerated index.html.

Every service lives in one place (DATA), and the header mega-menus, the
service explorer, the mobile drawer and the footer are all generated from it,
so they can never drift out of sync.
"""
import sys
from pathlib import Path

HERE = Path(__file__).parent
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE.parent.parent / "index.html"

def icon(path_d, cls="icon", sw="2"):
    return (f'<svg class="{cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="{sw}" '
            f'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{path_d}</svg>')

ICONS = {
    "ICON_ARROW": icon('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    "ICON_CHEV_DOWN": icon('<path d="m6 9 6 6 6-6"/>'),
    "ICON_CHEV_RIGHT": icon('<path d="m9 6 6 6-6 6"/>'),
    "ICON_GLOBE": icon('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9M12 3C9.5 5.7 8.2 8.7 8.2 12s1.3 6.3 3.8 9"/>'),
    "ICON_MENU": icon('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    "ICON_CLOSE": icon('<path d="M6 6l12 12M18 6 6 18"/>'),
    "ICON_INFO": icon('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),
    "ICON_PHONE": icon('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>'),
    "ICON_WHATSAPP": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.84 9.84 0 0 0-8.46 14.86L2.05 22l5.28-1.49A9.98 9.98 0 0 0 12.04 22 9.96 9.96 0 0 0 22 12.04 10 10 0 0 0 12.04 2Zm0 18.3a8.26 8.26 0 0 1-4.21-1.15l-.3-.18-3.13.88.89-3.05-.2-.32A8.18 8.18 0 0 1 3.78 12a8.27 8.27 0 1 1 8.26 8.3Zm4.53-6.19c-.25-.12-1.47-.72-1.7-.8-.23-.09-.4-.13-.57.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-1.47-.73-2.43-1.3-3.4-2.96-.26-.44.26-.41.73-1.36.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.57-.43h-.48c-.16 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.75 1.58.68 2.2.74 2.99.62.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z"/></svg>',
    "ICON_FACEBOOK": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.72 22v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.03.29-1.73 1.76-1.73h1.88V2.14A25.1 25.1 0 0 0 14.62 2c-2.71 0-4.57 1.66-4.57 4.7v2.62H7v3.56h3.05V22h3.67Z"/></svg>',
    "BRAND_MARK": ('<svg class="brand-mark" viewBox="0 0 20 20" width="22" height="22" aria-hidden="true">'
                   '<rect class="m1" x="0" y="0" width="9" height="9" rx="2"/><rect class="m2" x="11" y="0" width="9" height="9" rx="2"/>'
                   '<rect class="m3" x="0" y="11" width="9" height="9" rx="2"/><rect class="m4" x="11" y="11" width="9" height="9" rx="2"/></svg>'),
}

# ---------------------------------------------------------------------------
# Content. Strings are HTML (use &amp; for ampersands).
# Each service: (id, list name, panel heading or None, summary, detail)
# ---------------------------------------------------------------------------
DATA = [
    {
        "id": "cloud", "label": "Cloud &amp; IT", "plain": "Cloud & IT",
        "tab_desc": "Architecture, DevSecOps, managed IT",
        "mega_blurb": "Architecture, DevSecOps, security and managed IT — for a single project or an ongoing contract.",
        "title": "Infrastructure, delivery &amp; support.",
        "lede": "From first architecture decisions to the platform your team depends on every day — built so your team can focus on the product, not the systems underneath it. Scoped for a short project, a managed-services contract or a multi-year engagement.",
        "actions": [("Start a project", "/project", "primary"), ("Contact us", "#contact", "contact")],
        "tags": ["Cloud-agnostic", "Kubernetes", "Terraform", "GitHub Actions", "SAP", "ServiceNow", "AI / ML"],
        "cta_label": "Discuss this service",
        "services": [
            ("svc-cloud-architecture", "Cloud Architecture", None,
             "Landing zones and migrations, built for compliance and scale.",
             "Cloud-agnostic landing zones and migrations across any cloud, built for real compliance and scale across your entire IT infrastructure."),
            ("svc-devsecops", "DevSecOps &amp; CI/CD", None,
             "Automated pipelines with security and rollback built in.",
             "Automated pipelines with testing, security scanning, release controls, and rollback built into the delivery flow."),
            ("svc-platform-engineering", "Platform Engineering", None,
             "Kubernetes and infrastructure-as-code foundations that keep environments reliable.",
             "Kubernetes and infrastructure-as-code foundations that keep environments consistent and reliable."),
            ("svc-security-compliance", "Security &amp; Compliance", None,
             "Vulnerability management and audit-ready practices for regulated teams.",
             "Vulnerability management, secrets hygiene, identity controls, and audit-ready practices for regulated teams."),
            ("svc-ai-automation", "AI &amp; Automation", None,
             "AI and machine learning wired into real pipelines, not demos.",
             "AI and machine-learning services from any cloud — wired into real pipelines to solve repetitive work effectively."),
            ("svc-managed-it", "Managed IT &amp; Support", None,
             "Helpdesk and systems support, scaled to your team.",
             "Helpdesk, Microsoft 365, Google Workspace, SAP security, and ServiceNow support — scaled to the way your team actually works."),
            ("svc-web-apps", "Websites, Apps &amp; Workflows", None,
             "Websites, internal tools and automated workflows, built fast.",
             "Need a website, a small internal tool, or a workflow automated? We build those fast, without cutting corners. You're looking at one of ours right now."),
        ],
    },
    {
        "id": "bookkeeping", "label": "Bookkeeping", "plain": "Bookkeeping",
        "tab_desc": "Monthly books, payroll, Medicaid-ready records",
        "mega_blurb": "Monthly bookkeeping, payroll support and Medicaid-ready records, explained in plain language.",
        "title": "Clean records, clear decisions.",
        "lede": "Straightforward monthly bookkeeping for small businesses and Medicaid providers — clean books and clear numbers, explained in plain language, whether you run one entity or several.",
        "actions": [("Start onboarding", "/start", "primary"), ("Contact us", "#contact", "contact")],
        "tags": ["Reconciliation", "Reporting", "Payroll support", "Medicaid cost reports", "QuickBooks", "Xero", "Tax-ready records"],
        "cta_label": "Discuss this service",
        "region_note": "Payroll (W-2 / 1099) and Medicaid items refer to US requirements. Outside the US? Tell us where your business operates and we'll confirm what fits.",
        "services": [
            ("svc-monthly-bookkeeping", "Monthly Bookkeeping", None,
             "Transaction categorization and ledger care, every month.",
             "Ongoing transaction categorization and general-ledger care, organized on a predictable monthly rhythm."),
            ("svc-bank-reconciliation", "Bank Reconciliation", None,
             "Accounts matched carefully so your books stay accurate.",
             "Accounts matched carefully so your books reflect what actually moved through the business without errors."),
            ("svc-financial-reporting", "Financial Reporting", None,
             "Profit &amp; Loss and Balance Sheet reporting, every month.",
             "Profit &amp; Loss and Balance Sheet reporting that gives you a clean monthly view of performance and position."),
            ("svc-payroll-support", "Payroll Support", None,
             "Payroll and contractor tracking for W-2 and 1099 reporting.",
             "Organized payroll and contractor tracking for the records that support prompt W-2 and 1099 reporting."),
            ("svc-cleanup", "Cleanup &amp; Catch-up", None,
             "Behind on the books? We bring you current.",
             "Past transactions are reviewed and brought forward through a separately scoped cleanup plan."),
            ("svc-quickbooks", "QuickBooks Setup", None,
             "QuickBooks Online set up around how you earn and spend.",
             "QuickBooks Online setup and chart-of-accounts structure that fits the way your business earns and spends."),
            ("svc-medicaid", "Medicaid &amp; Gov't Payer Readiness", None,
             "Records formatted for government cost reporting.",
             "Bookkeeping records formatted with government cost reporting in mind, helping healthcare operators stay organized for the strict reporting their work requires."),
        ],
    },
    {
        "id": "equipment", "label": "Equipment", "plain": "Equipment", "soon": True,
        "tab_desc": "Servers, networking, storage",
        "mega_blurb": "Servers, networking and storage — sourced for the workloads you actually run. Launching soon.",
        "title": "Heavy IT equipment, sourced and ready.",
        "lede": "We're building a hardware and equipment arm of Logiztek — servers, networking, storage and the infrastructure around them — for teams who'd rather have one partner line up the equipment and the people managing it.",
        "notice": "<strong>Launching soon.</strong> Sourcing opens to early-access clients first. Join the list and we'll reach out directly once it's live — no spam, no sales calls until you ask for one.",
        "actions": [("Join early access", "#contact", "contact-primary")],
        "tags": ["Servers", "Networking", "Storage &amp; backup", "Racks &amp; power", "Decommission &amp; trade-in", "Procurement support"],
        "cta_label": "Join early access",
        "services": [
            ("svc-servers", "Compute &amp; Server Hardware", None,
             "Servers and compute nodes — new, refurbished or in between.",
             "Enterprise servers and compute nodes sourced for the workloads you're actually running — new, refurbished, or somewhere in between."),
            ("svc-networking", "Networking &amp; Security Appliances", None,
             "Switches and firewalls, specified to match your architecture.",
             "Switches, firewalls, and the networking layer underneath it all, specified to match your architecture."),
            ("svc-storage", "Storage &amp; Backup Systems", None,
             "Storage and backup, scoped to what you need to protect.",
             "Storage arrays and backup hardware scoped for how much data you actually need to keep safe."),
            ("svc-decommission", "Decommission, Resale &amp; Trade-In", None,
             "Retiring old hardware? Recover its value.",
             "We help assess, decommission, and recover value from equipment you no longer need."),
        ],
    },
    {
        "id": "growth", "label": "Growth", "plain": "Growth",
        "tab_desc": "Business loans, training, financial readiness",
        "mega_blurb": "Business loan connections, training and financial readiness for small business owners — local and international.",
        "title": "Growth support, built for owners.",
        "lede": "Hands-on support for small business owners — financing connections, practical training and financial readiness, for businesses building locally and reaching into international markets.",
        "actions": [("Start the conversation", "#contact", "contact-primary")],
        "tags": ["Startup &amp; working capital", "Business training", "Financial readiness", "Grant &amp; funding guidance", "Government contracting", "International expansion", "Mentorship"],
        "cta_label": "Discuss this service",
        "services": [
            ("svc-business-loans", "Business Loans &amp; Financing", "Need a loan to jump-start your business?",
             "We connect small business owners with financing options suited to where they are.",
             "If startup capital or working capital is what's standing between you and your next step, tell us what you need it for and where things stand — we'll help you find a financing option that fits."),
            ("svc-training", "Business Training &amp; Workshops", None,
             "Practical sessions on running the business side of a business.",
             "Operations, financial literacy, and the systems that keep a small business organized as it grows."),
            ("svc-financial-readiness", "Financial Readiness Guidance", None,
             "Get your financials ready for lenders, investors or grants.",
             "Help getting your financials, records, and documentation in shape for lenders, investors, or grant applications."),
            ("svc-gov-contracting", "Government &amp; Grant Contracting", None,
             "Guidance on public-sector and grant-funded opportunities.",
             "From eligibility basics to getting your paperwork and bookkeeping audit-ready."),
            ("svc-international", "International Market Readiness", None,
             "The groundwork for expanding beyond your home market.",
             "Support for businesses expanding beyond their home market — the financial and operational groundwork that cross-border growth requires."),
        ],
    },
]

A = ICONS["ICON_ARROW"]


def nav_triggers():
    out = []
    for d in DATA:
        out.append(
            f'        <button type="button" class="nav-trigger" data-track="{d["id"]}" aria-expanded="false" aria-controls="mega-{d["id"]}">'
            f'{d["label"]}{ICONS["ICON_CHEV_DOWN"]}</button>')
    return "\n".join(out)


def mega_panels():
    out = []
    for d in DATA:
        items = "\n".join(
            f'            <li><a href="#{sid}"><strong>{name}</strong><span>{summary}</span></a></li>'
            for sid, name, _h, summary, _det in d["services"])
        soon = ' <span class="soon">Soon</span>' if d.get("soon") else ""
        extra = ""
        for label, href, kind in d["actions"]:
            if kind == "primary":
                extra = f'\n            <a class="link-arrow" href="{href}">{label} {A}</a>'
        out.append(f'''    <div class="mega" id="mega-{d["id"]}" data-track="{d["id"]}" role="region" aria-label="{d["plain"]} services">
      <div class="shell mega-inner">
        <div class="mega-intro">
          <p class="eyebrow">{d["label"]}{soon}</p>
          <h3>{d["title"]}</h3>
          <p>{d["mega_blurb"]}</p>
          <div class="links">
            <a class="link-arrow" href="#{d["id"]}">Explore {d["label"]} {A}</a>{extra}
          </div>
        </div>
        <ul class="mega-list">
{items}
        </ul>
      </div>
    </div>''')
    return "\n".join(out)


def drawer_groups():
    out = []
    for d in DATA:
        items = "\n".join(f'          <li><a href="#{sid}">{name}</a></li>' for sid, name, *_ in d["services"])
        soon = ' <span class="soon">Soon</span>' if d.get("soon") else ""
        out.append(f'''      <div class="drawer-group" data-track="{d["id"]}">
        <button type="button" class="drawer-toggle" aria-expanded="false"><span><span class="dot"></span>{d["label"]}{soon}</span>{ICONS["ICON_CHEV_DOWN"]}</button>
        <ul class="drawer-list">
          <li><a class="all" href="#{d["id"]}">Overview — {d["label"]}</a></li>
{items}
        </ul>
      </div>''')
    return "\n".join(out)


def disc_tabs():
    out = []
    for i, d in enumerate(DATA):
        sel = "true" if i == 0 else "false"
        soon = ' <span class="soon">Soon</span>' if d.get("soon") else ""
        out.append(
            f'          <a class="disc-tab" href="#{d["id"]}" role="tab" id="tab-{d["id"]}" aria-controls="{d["id"]}" '
            f'aria-selected="{sel}" data-track="{d["id"]}"><strong><i aria-hidden="true"></i>{d["label"]}{soon}</strong>'
            f'<span class="desc">{d["tab_desc"]}</span></a>')
    return "\n".join(out)


def action_buttons(d):
    out = []
    for label, href, kind in d["actions"]:
        if kind == "primary":
            out.append(f'<a class="btn btn-accent" href="{href}">{label} {A}</a>')
        elif kind == "contact-primary":
            out.append(f'<a class="btn btn-accent" href="#contact" data-contact data-track="{d["id"]}">{label} {A}</a>')
        else:
            out.append(f'<a class="btn btn-outline" href="#contact" data-contact data-track="{d["id"]}">{label}</a>')
    return "".join(out)


def tracks():
    out = []
    for ti, d in enumerate(DATA):
        n = len(d["services"])
        tags = "".join(f"<li>{t}</li>" for t in d["tags"])
        notices = ""
        if d.get("notice"):
            notices += f'\n          <div class="notice">{ICONS["ICON_INFO"]}<p>{d["notice"]}</p></div>'
        if d.get("region_note"):
            notices += f'\n          <div class="notice region-note">{ICONS["ICON_INFO"]}<p>{d["region_note"]}</p></div>'
        rows = []
        for i, (sid, name, heading, summary, detail) in enumerate(d["services"]):
            first = i == 0
            plain_name = name.replace("&amp;", "&")
            rows.append(
                f'            <button type="button" class="svc-item" id="{sid}-btn" role="tab" aria-controls="{sid}" '
                f'aria-selected="{"true" if first else "false"}" aria-expanded="{"true" if first else "false"}" tabindex="{0 if first else -1}">'
                f'<span class="n">{i + 1:02d}</span><span class="name">{name}</span>{ICONS["ICON_CHEV_RIGHT"]}</button>')
            rows.append(
                f'''            <div class="svc-panel{" is-active" if first else ""}" id="{sid}" role="tabpanel" aria-labelledby="{sid}-btn">
              <p class="eyebrow">{d["label"]} · {i + 1:02d}</p>
              <h4>{heading or name}</h4>
              <p class="summary">{summary}</p>
              <p class="detail">{detail}</p>
              <div class="panel-actions">
                <a class="btn btn-accent btn-sm" href="#contact" data-contact data-track="{d["id"]}" data-service="{plain_name.replace('"', '&quot;')}">{d["cta_label"]} {A}</a>
              </div>
            </div>''')
        rows_html = "\n".join(rows)
        out.append(f'''        <!-- {d["plain"]} -->
        <div class="track{" active" if ti == 0 else ""}" id="{d["id"]}" data-track="{d["id"]}" role="tabpanel" aria-labelledby="tab-{d["id"]}">
          <div class="track-intro">
            <div>
              <h3>{d["title"]}</h3>
              <p>{d["lede"]}</p>
            </div>
            <div class="track-side">
              <div class="track-actions">{action_buttons(d)}</div>
              <div>
                <div class="tags-label">Areas &amp; platforms</div>
                <ul class="tags">{tags}</ul>
              </div>
            </div>
          </div>{notices}
          <div class="explorer" style="--n:{n}">
{rows_html}
          </div>
        </div>''')
    return "\n\n".join(out)


def footer_cols():
    out = []
    for d in DATA:
        items = "".join(f'<li><a href="#{sid}">{name}</a></li>' for sid, name, *_ in d["services"])
        out.append(f'        <div class="footer-col"><h4>{d["label"]}</h4><ul>{items}</ul></div>')
    return "\n".join(out)


def main():
    tpl = (HERE / "template.html").read_text(encoding="utf-8")
    script = (HERE / "site.js").read_text(encoding="utf-8").rstrip("\n")
    blocks = dict(ICONS)
    blocks.update({
        "NAV_TRIGGERS": nav_triggers(),
        "MEGA_PANELS": mega_panels(),
        "DRAWER_GROUPS": drawer_groups(),
        "DISC_TABS": disc_tabs(),
        "TRACKS": tracks(),
        "FOOTER_COLS": footer_cols(),
        "SCRIPT": script,
    })
    for k, v in blocks.items():
        tpl = tpl.replace("{{" + k + "}}", v)
    if "{{" in tpl:
        raise SystemExit("Unfilled placeholder: " + tpl[tpl.index("{{"):tpl.index("{{") + 40])
    ids = [s[0] for d in DATA for s in d["services"]]
    assert len(ids) == len(set(ids)), "duplicate service ids"
    OUT.write_text(tpl, encoding="utf-8")
    print("wrote", OUT, len(tpl.splitlines()), "lines;", len(ids), "services")


main()
