/* ==========================================================================
   สคริปต์ควบคุมส่วนหัว (Navbar) ส่วนท้าย (Footer) และการแสดงผลข้อมูลอัตโนมัติ
   หมายเหตุ: ผู้ดูแลเว็บทั่วไปไม่จำเป็นต้องแก้ไฟล์นี้ (ให้แก้ที่ data/content.js แทน)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  renderSharedLayout();
  renderPageSpecificContent();
});

function renderSharedLayout() {
  const info = SITE_DATA.info;
  const currentPage = document.body.getAttribute("data-page") || "home";

  // 1. สร้าง Top Bar + Navbar อัตโนมัติทุกหน้า
  const headerEl = document.getElementById("site-header");
  if (headerEl) {
    const logoHtml = info.logoImage
      ? `<img src="${info.logoImage}" alt="${info.departmentTH}">`
      : info.logoText;

    headerEl.innerHTML = `
      <div class="top-bar">
        <div class="container top-bar-inner">
          <div>${info.facultyTH} • ${info.universityTH} (${info.campusTH})</div>
          <div class="top-bar-links">
            <a href="${info.facultyWebUrl}" target="_blank" rel="noopener">เว็บคณะฯ (eng.ksu.ac.th)</a>
            <span>|</span>
            <a href="${info.universityWebUrl}" target="_blank" rel="noopener">เว็บมหาวิทยาลัย (ksu.ac.th)</a>
            <span>|</span>
            <a href="${info.facebookUrl}" target="_blank" rel="noopener">Facebook เพจสาขา ↗</a>
            <span>|</span>
            <a href="${info.admissionUrl}" target="_blank" rel="noopener">สมัครเรียน มกส.</a>
          </div>
        </div>
      </div>

      <header class="navbar">
        <div class="container navbar-inner">
          <a href="index.html" class="brand">
            <div class="brand-logo ${info.logoImage ? 'has-image' : ''}">${logoHtml}</div>
            <div>
              <div class="brand-text-th">${info.departmentTH}</div>
              <div class="brand-text-en">${info.departmentEN}</div>
            </div>
          </a>

          <button class="nav-toggle" id="nav-toggle" aria-label="เปิดเมนู">
            ☰ เมนู
          </button>

          <ul class="nav-menu" id="nav-menu">
            <li><a href="index.html" class="${currentPage === 'home' ? 'active' : ''}">หน้าแรก</a></li>
            <li><a href="programs.html" class="${currentPage === 'programs' ? 'active' : ''}">หลักสูตร (3 หลักสูตร)</a></li>
            <li><a href="labs.html" class="${currentPage === 'labs' ? 'active' : ''}">ห้องปฏิบัติการ</a></li>
            <li><a href="faculty.html" class="${currentPage === 'faculty' ? 'active' : ''}">บุคลากร</a></li>
            <li><a href="news.html" class="${currentPage === 'news' ? 'active' : ''}">ข่าวสาร & ดาวน์โหลด</a></li>
            <li><a href="contact.html" class="${currentPage === 'contact' ? 'active' : ''}">ติดต่อเรา</a></li>
          </ul>
        </div>
      </header>
    `;

    const toggleBtn = document.getElementById("nav-toggle");
    const menuEl = document.getElementById("nav-menu");
    if (toggleBtn && menuEl) {
      toggleBtn.addEventListener("click", function () {
        menuEl.classList.toggle("open");
      });
    }
  }

  // 2. สร้าง Footer อัตโนมัติทุกหน้า
  const footerEl = document.getElementById("site-footer");
  if (footerEl) {
    const year = new Date().getFullYear() + 543;
    footerEl.innerHTML = `
      <footer class="footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <h3>${info.departmentTH}</h3>
              <p style="margin-bottom: 10px;">${info.facultyTH} ${info.universityTH}</p>
              <p style="color: #94A3B8; font-size: 0.88rem;">${info.address}</p>
              <p style="margin-top: 10px; font-size: 0.88rem;">โทร: ${info.phone} | อีเมล: ${info.email}</p>
              <div style="margin-top: 14px;">
                <a href="${info.facebookUrl}" target="_blank" rel="noopener" class="fb-footer-badge">
                  ${getFacebookIconSvg(16)}
                  <span>ติดตามเพจ Facebook สาขาวิชาฯ ↗</span>
                </a>
              </div>
            </div>

            <div>
              <h3>สำหรับนักศึกษา</h3>
              <ul class="footer-links">
                ${(SITE_DATA.studentLinks || [])
                  .map(function (item) {
                    return `<li><a href="${item.url}" target="_blank" rel="noopener">• ${item.title} ↗</a></li>`;
                  })
                  .join("")}
              </ul>
            </div>

            <div>
              <h3>ลิงก์หน่วยงานที่เกี่ยวข้อง</h3>
              <ul class="footer-links">
                <li><a href="${info.facultyWebUrl}" target="_blank" rel="noopener">คณะวิศวกรรมศาสตร์และเทคโนโลยีอุตสาหกรรม ↗</a></li>
                <li><a href="${info.universityWebUrl}" target="_blank" rel="noopener">มหาวิทยาลัยกาฬสินธุ์ (KSU) ↗</a></li>
                <li><a href="${info.regWebUrl}" target="_blank" rel="noopener">ระบบบริการการศึกษา(ESS) ↗</a></li>
                <li><a href="${info.facebookUrl}" target="_blank" rel="noopener">Facebook เพจสาขาวิชาฯ ↗</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© พ.ศ. ${year} ${info.departmentTH} ${info.universityTH}</span>
            <span>ออกแบบและพัฒนาเพื่ออัปโหลดใช้งานบนระบบเครือข่าย .ksu.ac.th</span>
          </div>
        </div>
      </footer>
    `;
  }

  // 3. ปุ่มลอยติดต่อด่วนเพจ Facebook สาขาวิชาฯ มุมขวาล่างทุกหน้า
  if (info.facebookUrl && !document.getElementById("fb-float-btn")) {
    const fbFloat = document.createElement("a");
    fbFloat.id = "fb-float-btn";
    fbFloat.className = "fb-float-btn";
    fbFloat.href = info.facebookUrl;
    fbFloat.target = "_blank";
    fbFloat.rel = "noopener";
    fbFloat.setAttribute("aria-label", "เปิดเพจ Facebook " + info.facebookName);
    fbFloat.innerHTML = `
      ${getFacebookIconSvg(20)}
      <span class="fb-float-label">เพจ Facebook สาขา</span>
    `;
    document.body.appendChild(fbFloat);
  }
}

function getFacebookIconSvg(size) {
  const s = size || 20;
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="flex-shrink:0;"><path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.026 4.388 11.02 10.125 11.927v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971H15.83c-1.491 0-1.956.931-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.093 24 18.1 24 12.073z"/></svg>`;
}

function renderPageSpecificContent() {
  // 0. แสดงการ์ดหัวหน้าสาขาวิชาฯ และคำคมเชิญชวนในหน้าแรก (index.html)
  const hotlineEl = document.getElementById("hero-hotline-card");
  if (hotlineEl && SITE_DATA.headHotline) {
    const h = SITE_DATA.headHotline;
    hotlineEl.innerHTML = `
      <div class="hotline-profile">
        <div class="hotline-photo-box">
          <img src="${h.image}" alt="${h.nameTH}">
        </div>
        <div class="hotline-info">
          <div class="hotline-header-badge">${h.titleBadge}</div>
          <div class="hotline-name-th">${h.nameTH}</div>
          <div class="hotline-role">${(h.position || "").replace("หัวหน้าสาขาวิชา", "หัวหน้าสาขาวิชา<br>")}</div>
        </div>
      </div>
      <blockquote class="hotline-quote">${h.quote}</blockquote>
    `;
  }

  // 1. แสดงการ์ด 3 หลักสูตรในหน้าแรก (แสดงเฉพาะป้ายระดับ ชื่อหลักสูตรไทย-อังกฤษ และคลิกที่แถบการ์ดเพื่อเข้าดูรายละเอียด)
  const homeProgramsEl = document.getElementById("home-programs-grid");
  if (homeProgramsEl) {
    homeProgramsEl.innerHTML = SITE_DATA.programs
      .map(function (p) {
        return `
          <a href="${p.pageUrl}" class="card program-card home-program-card ${p.styleClass}">
            <div><span class="badge ${p.badgeClass}">${p.level}</span></div>
            <h3 class="card-title">${p.degreeShort}</h3>
            <div class="card-subtitle" style="margin-bottom: 0;">${p.titleEN}</div>
          </a>
        `;
      })
      .join("");
  }

  // 2. แสดงข่าวล่าสุดในหน้าแรก (3 ข่าวแรก)
  const homeNewsEl = document.getElementById("home-news-grid");
  if (homeNewsEl) {
    homeNewsEl.innerHTML = SITE_DATA.news
      .slice(0, 3)
      .map(function (n, idx) {
        return createNewsCardHtml(n, idx);
      })
      .join("");
    setupNewsModal(homeNewsEl);
  }

  // 3. แสดงภาพรวมทั้ง 3 หลักสูตรในหน้า programs.html พร้อมปุ่มคลิกไปหน้าใหม่ของแต่ละหลักสูตร
  const fullProgramsEl = document.getElementById("full-programs-list");
  if (fullProgramsEl) {
    fullProgramsEl.innerHTML = SITE_DATA.programs
      .map(function (p) {
        const pdfBtnHtml = p.curriculumPdf && p.curriculumPdf !== "#"
          ? `<a href="${p.curriculumPdf}" target="_blank" rel="noopener" class="btn btn-outline">${p.pdfBtnLabel || "📄 ดาวน์โหลดเล่ม มคอ.2 (PDF)"}</a>`
          : "";

        return `
          <section id="${p.id}" class="card program-card ${p.styleClass}" style="margin-bottom: 28px; padding: 30px;">
            <div class="grid-2" style="align-items: center;">
              <div>
                <span class="badge ${p.badgeClass}" style="margin-bottom: 10px;">${p.level}</span>
                <h2 style="font-size: 1.45rem; margin-bottom: 4px;">
                  <a href="${p.pageUrl}">${p.titleTH}</a>
                </h2>
                <div style="color: var(--text-muted); font-size: 0.92rem; margin-bottom: 14px;">${p.titleEN}</div>
                <p style="margin-bottom: 14px;">${p.summary}</p>
                <div style="background: var(--bg-body); border: 1px solid var(--border); padding: 12px 16px; border-radius: 10px; font-size: 0.9rem; margin-bottom: 16px;">
                  <div style="margin-bottom: 4px;"><strong>จำนวนหน่วยกิต:</strong> ${p.totalCredits}</div>
                  <div style="margin-bottom: 4px;"><strong>ค่าธรรมเนียมการศึกษา:</strong> ${p.tuition}</div>
                  <div><strong>คุณสมบัติผู้สมัคร:</strong> ${p.applicant}</div>
                </div>
                <div style="display: flex; flex-wrap: wrap; gap: 10px;">
                  <a href="${p.pageUrl}" class="btn btn-primary">ดูโครงสร้างหลักสูตร & แผนการเรียนฉบับเต็ม →</a>
                  ${pdfBtnHtml}
                </div>
              </div>

              <div>
                <a href="${p.pageUrl}">
                  <img src="${p.image}" alt="${p.titleTH}" class="card-img" style="height: 205px;">
                </a>
                <div style="background: var(--bg-body); border-radius: 12px; padding: 16px; border: 1px solid var(--border);">
                  <h4 style="font-size: 0.98rem; margin-bottom: 8px;">จุดเด่นของหลักสูตร</h4>
                  <ul class="card-list" style="margin: 0 0 12px 0;">
                    ${p.highlights.map(function (h) { return `<li>${h}</li>`; }).join("")}
                  </ul>
                  <h4 style="font-size: 0.98rem; margin-bottom: 6px;">อาชีพหลังสำเร็จการศึกษา</h4>
                  <p style="font-size: 0.88rem; color: var(--text-muted);">${p.careers.join(" • ")}</p>
                </div>
              </div>
            </div>
          </section>
        `;
      })
      .join("");
  }

  // 4. แสดงหน้าเฉพาะของแต่ละหลักสูตร (program-me.html, program-mte.html, program-auto.html)
  const programDetailRoot = document.getElementById("program-detail-root");
  if (programDetailRoot) {
    const programId = document.body.getAttribute("data-program-id");
    renderSingleProgramPage(programDetailRoot, programId);
  }

  // 5. แสดงห้องปฏิบัติการแยกตามหมวดห้อง (1.1 - 1.10) และซอฟต์แวร์ (1.11) ในหน้า labs.html
  const labsPageRoot = document.getElementById("labs-page-root");
  if (labsPageRoot) {
    renderLabsPage(labsPageRoot);
  }

  // 6. แสดงรายชื่อคณาจารย์ในหน้า faculty.html (แสดงเฉพาะรูป ชื่อไทย ชื่ออังกฤษ และคลิกเปิดป๊อปอัพประวัติส่วนตัว)
  const facultyGridEl = document.getElementById("faculty-grid");
  if (facultyGridEl) {
    facultyGridEl.innerHTML = SITE_DATA.faculty
      .map(function (person, idx) {
        const nameTH = person.nameTH || person.name || "";
        const nameEN = person.nameEN || "";
        const cardPosHtml = person.cardPosition
          ? `<div style="margin-top: 8px;"><span class="badge badge-maroon">${person.cardPosition}</span></div>`
          : "";
        return `
          <article class="card faculty-card" data-faculty-idx="${idx}" role="button" tabindex="0" aria-label="ดูประวัติ ${nameTH}">
            <div class="faculty-photo-wrap">
              <img src="${person.image}" alt="${nameTH}" class="faculty-photo" loading="lazy">
            </div>
            <div class="faculty-card-body">
              <h3 class="faculty-name-th">${nameTH}</h3>
              <div class="faculty-name-en">${nameEN}</div>
              ${cardPosHtml}
            </div>
          </article>
        `;
      })
      .join("");

    setupFacultyModal(facultyGridEl);
  }

  // 7. แสดงข่าวทั้งหมดและรายการดาวน์โหลดในหน้า news.html
  const allNewsEl = document.getElementById("all-news-grid");
  if (allNewsEl) {
    allNewsEl.innerHTML = SITE_DATA.news
      .map(function (n, idx) {
        return createNewsCardHtml(n, idx);
      })
      .join("");
    setupNewsModal(allNewsEl);
  }

  const downloadsEl = document.getElementById("downloads-list");
  if (downloadsEl) {
    downloadsEl.innerHTML = SITE_DATA.downloads
      .map(function (d) {
        const hasFile = d.url && d.url !== "#";
        return `
          <a href="${d.url}" ${hasFile ? 'target="_blank" rel="noopener"' : ''} class="download-item">
            <div>
              <div style="font-weight: 600;">📄 ${d.title}</div>
              <div style="font-size: 0.82rem; color: var(--text-muted);">
                ${hasFile ? "คลิกเพื่อเปิดอ่านหรือดาวน์โหลดไฟล์ PDF" : "เตรียมอัปโหลดไฟล์เอกสาร"}
              </div>
            </div>
            <span class="badge badge-maroon">${d.type}</span>
          </a>
        `;
      })
      .join("");
  }

  // 8. แสดงข้อมูลติดต่อในหน้า contact.html
  const contactBoxEl = document.getElementById("contact-details-box");
  if (contactBoxEl) {
    const info = SITE_DATA.info;
    contactBoxEl.innerHTML = `
      <h2 style="font-size: 1.35rem; margin-bottom: 12px;">${info.departmentTH}</h2>
      <p style="font-weight: 600; color: var(--primary); margin-bottom: 6px;">${info.facultyTH} ${info.universityTH} (${info.campusTH})</p>
      <p style="color: var(--text-muted); margin-bottom: 20px;">${info.address}</p>

      <div style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 24px;">
        <a href="tel:${info.phone.replace(/\s+/g, '')}" class="download-item">
          <span>📞 โทรศัพท์ติดต่อ</span>
          <strong>${info.phone}</strong>
        </a>
        <a href="mailto:${info.email}" class="download-item">
          <span>✉ อีเมล</span>
          <strong>${info.email}</strong>
        </a>
        <a href="${info.facebookUrl}" target="_blank" rel="noopener" class="download-item" style="border-color: #BFDBFE; background: #EFF6FF;">
          <span style="display: inline-flex; align-items: center; gap: 8px; color: #1D4ED8; font-weight: 600;">
            ${getFacebookIconSvg(18)} Facebook Page
          </span>
          <strong style="color: #1D4ED8;">${info.facebookName} ↗</strong>
        </a>
      </div>

      <div style="display: flex; flex-wrap: wrap; gap: 10px;">
        <a href="${info.admissionUrl}" target="_blank" rel="noopener" class="btn btn-primary">สมัครเรียนออนไลน์ ↗</a>
        <a href="${info.facebookUrl}" target="_blank" rel="noopener" class="btn btn-facebook">
          ${getFacebookIconSvg(18)} ทักแชท / เปิดเพจ Facebook ↗
        </a>
        <a href="${info.facultyWebUrl}" target="_blank" rel="noopener" class="btn btn-outline">เว็บไซต์คณะวิศวกรรมศาสตร์ฯ ↗</a>
      </div>
    `;
  }
}

function renderSingleProgramPage(rootEl, programId) {
  const d = SITE_DATA.programDetails && SITE_DATA.programDetails[programId];
  if (!d) return;

  const hasPdf = d.curriculumPdf && d.curriculumPdf !== "#";
  const pendingNoticeHtml = d.isPendingUpdate
    ? `
      <div style="background: #FFFBEB; border: 1px solid #F59E0B; color: #92400E; padding: 16px 20px; border-radius: 12px; margin-bottom: 28px;">
        <strong>📌 หมายเหตุสำหรับผู้ดูแลเว็บไซต์:</strong> หน้านี้จัดเตรียมโครงสร้างรอรับข้อมูลเล่มหลักสูตร <strong>ปวส. เทคนิคยานยนต์</strong> เรียบร้อยแล้ว เมื่อมีไฟล์เล่มหลักสูตร สามารถนำข้อมูลหน่วยกิตและรายวิชามาใส่เพิ่มในไฟล์ <code>data/content.js</code> (ส่วน <code>programDetails.auto</code>) ได้ทันทีครับ
      </div>
    `
    : "";

  const accreditationHtml = d.accreditation
    ? `
      <div class="accreditation-card">
        <div class="accreditation-info">
          <span class="accreditation-tag">${d.accreditation.tag}</span>
          <h2 class="accreditation-title">${d.accreditation.title}</h2>
          <div class="accreditation-subtitle">${d.accreditation.subtitle}</div>
          <p class="accreditation-desc">${d.accreditation.description}</p>
        </div>
        <div class="accreditation-cert-wrap">
          <div class="accreditation-cert-box" id="accreditation-cert-trigger" role="button" tabindex="0" aria-label="คลิกเพื่อขยายดูใบรับรองปริญญาจากสภาวิศวกร">
            <img src="${d.accreditation.image}" alt="${d.accreditation.title}" class="accreditation-cert-img">
            <div class="accreditation-zoom-hint">🔍 คลิกที่รูปเพื่อขยายดูใบรับรองขนาดเต็ม</div>
          </div>
        </div>
      </div>
    `
    : "";

  const flowchartIconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="6" height="5" rx="1"/><rect x="15" y="3" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M9 5.5h6"/><path d="M6 8v5.5a2 2 0 0 0 2 2h7"/><path d="M13 13.5l2 2-2 2"/></svg>`;

  const planChartBtnsHtml = d.studyPlanCharts && d.studyPlanCharts.length > 0
    ? `
      <div class="plan-chart-btns">
        ${d.studyPlanCharts
          .map(function (ch, idx) {
            return `
              <button type="button" class="plan-chart-icon-btn" data-chart-idx="${idx}" title="คลิกเพื่อดู${ch.title}">
                <span class="plan-chart-icon-circle">${flowchartIconSvg}</span>
                <span>${ch.buttonLabel}</span>
              </button>
            `;
          })
          .join("")}
      </div>
    `
    : "";

  const studyPlansSectionHtml = d.studyPlan4Year && d.studyPlan4Year.length > 0
    ? `
      <section class="section section-alt">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="section-tag">Study Plans</span>
              <h2 class="section-title">แผนการศึกษาตลอดหลักสูตร</h2>
              <p class="section-subtitle">${d.studyPlanSubtitle || "คลิกสลับดูแผนการเรียนสำหรับผู้จบ ม.6 / ปวช. (4 ปี) และแผนเทียบโอนสำหรับผู้จบ ปวส."}</p>
            </div>
          </div>

          <div class="plan-toolbar">
            <div class="plan-tabs">
              <button type="button" class="plan-tab-btn active" data-plan-target="plan-4yr">
                ${d.plan1Label || "แผนการศึกษาปกติ 4 ปี (สำหรับผู้จบ ม.6 / ปวช.)"}
              </button>
              <button type="button" class="plan-tab-btn" data-plan-target="plan-transfer">
                ${d.plan2Label || "แผนการศึกษาเทียบโอน (สำหรับผู้จบ ปวส.)"}
              </button>
            </div>
            ${planChartBtnsHtml}
          </div>

          <div id="plan-4yr" class="plan-panel active">
            <div class="grid-2">
              ${d.studyPlan4Year.map(createSemesterCardHtml).join("")}
            </div>
          </div>

          <div id="plan-transfer" class="plan-panel">
            <div class="grid-2">
              ${d.studyPlanTransfer.map(createSemesterCardHtml).join("")}
            </div>
          </div>
        </div>
      </section>
    `
    : "";

  rootEl.innerHTML = `
    <!-- ส่วนหัวของหน้าหลักสูตร -->
    <section class="program-hero ${d.styleClass}">
      <div class="container">
        <div class="breadcrumb">
          <a href="index.html">หน้าแรก</a>
          <span>›</span>
          <a href="programs.html">หลักสูตรทั้งหมด</a>
          <span>›</span>
          <span>${d.degreeShortTH}</span>
        </div>

        <!-- ปุ่มสลับไปยังหน้าหลักสูตรอื่นได้ทันที -->
        <div class="program-switcher">
          <a href="program-me.html" class="${d.id === 'me' ? 'active' : ''}">1. วศ.บ. วิศวกรรมเครื่องกล</a>
          <a href="program-mte.html" class="${d.id === 'mte' ? 'active' : ''}">2. วศ.บ. วิศวกรรมเมคคาทรอนิกส์</a>
          <a href="program-auto.html" class="${d.id === 'auto' ? 'active' : ''}">3. ปวส. เทคนิคยานยนต์</a>
        </div>

        <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px;">
          <div class="hero-badge" style="margin-bottom: 0;">${d.badgeText}</div>
          ${d.accreditationBadge ? `<div class="hero-badge" style="margin-bottom: 0; background-color: rgba(254, 243, 199, 0.22); border-color: rgba(253, 230, 138, 0.55); color: #FEF3C7; font-weight: 600;">${d.accreditationBadge}</div>` : ""}
        </div>
        <h1 style="color: #FFFFFF; font-size: 2.05rem; margin-bottom: 6px;">${d.titleTH}</h1>
        <div style="color: rgba(255,255,255,0.88); font-size: 1.05rem; margin-bottom: 20px;">${d.titleEN}</div>

        <div style="display: flex; flex-wrap: wrap; gap: 12px;">
          <a href="${SITE_DATA.info.admissionUrl}" target="_blank" rel="noopener" class="btn btn-white">สมัครเรียนหลักสูตรนี้ ↗</a>
          ${hasPdf ? `<a href="${d.curriculumPdf}" target="_blank" rel="noopener" class="btn btn-outline-white">${d.pdfBtnLabel || "📄 ดาวน์โหลดเล่มหลักสูตร มคอ.2 (PDF)"}</a>` : ""}
          <a href="programs.html" class="btn btn-outline-white">← กลับหน้ารวม 3 หลักสูตร</a>
        </div>

        <div class="fact-grid">
          <div class="fact-box">
            <div class="fact-label">จำนวนหน่วยกิตรวม</div>
            <div class="fact-value">${d.totalCreditsShort}</div>
          </div>
          <div class="fact-box">
            <div class="fact-label">${d.fact2Label || "สิทธิการเทียบโอน ปวส."}</div>
            <div class="fact-value">${d.transferCreditsShort}</div>
          </div>
          <div class="fact-box">
            <div class="fact-label">ค่าธรรมเนียมการศึกษาเหมาจ่าย</div>
            <div class="fact-value">${d.tuitionShort}</div>
          </div>
          <div class="fact-box">
            <div class="fact-label">ระยะเวลาศึกษา</div>
            <div class="fact-value">${d.durationShort}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ข้อมูลทั่วไป ปรัชญา และโครงสร้างหน่วยกิต -->
    <section class="section">
      <div class="container">
        ${pendingNoticeHtml}
        ${accreditationHtml}

        <div class="grid-2">
          <div class="card">
            <span class="section-tag" style="width: fit-content;">Program Overview</span>
            <h2 style="font-size: 1.35rem; margin-bottom: 14px;">ข้อมูลทั่วไปของหลักสูตร</h2>
            <table class="info-table">
              <tbody>
                <tr>
                  <th>${d.degreeLabelTH || "ชื่อปริญญา (ภาษาไทย)"}</th>
                  <td>${d.degreeFullTH}<br><strong>อักษรย่อ:</strong> ${d.degreeShortTH}</td>
                </tr>
                <tr>
                  <th>${d.degreeLabelEN || "ชื่อปริญญา (ภาษาอังกฤษ)"}</th>
                  <td>${d.degreeFullEN}<br><strong>อักษรย่อ:</strong> ${d.degreeShortEN}</td>
                </tr>
                <tr>
                  <th>รหัสหลักสูตร</th>
                  <td>${d.programCode}</td>
                </tr>
                <tr>
                  <th>อัตลักษณ์บัณฑิต</th>
                  <td><strong>“${d.identity}”</strong></td>
                </tr>
                <tr>
                  <th>ปรัชญาของหลักสูตร</th>
                  <td>${d.philosophy}</td>
                </tr>
                <tr>
                  <th>จุดเน้นและความสำคัญ</th>
                  <td>${d.importance}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="card">
            <span class="section-tag" style="width: fit-content;">Credit Structure</span>
            <h2 style="font-size: 1.35rem; margin-bottom: 14px;">โครงสร้างหน่วยกิตตามหลักสูตร</h2>
            <div class="credit-table-wrap">
              <table class="credit-table">
                <colgroup>
                  <col>
                  <col class="credit-col-w">
                  <col class="credit-col-w">
                </colgroup>
                <thead>
                  <tr>
                    <th>หมวดวิชา</th>
                    <th colspan="2" style="text-align: center;">หน่วยกิต</th>
                  </tr>
                </thead>
                <tbody>
                  ${d.creditStructure
                    .map(function (row) {
                      const isSplit = row.col1 !== undefined;
                      const rowClass = row.isTotal
                        ? "credit-total-row"
                        : row.isMain
                        ? "credit-main-row"
                        : row.isSplitHeader
                        ? "credit-split-header-row"
                        : row.isSubItem
                        ? "credit-deep-sub-row"
                        : "credit-sub-row";

                      if (isSplit) {
                        return `
                          <tr class="${rowClass}">
                            <td class="credit-title-cell">${row.title}</td>
                            <td class="credit-val-split">${row.col1}</td>
                            <td class="credit-val-split">${row.col2}</td>
                          </tr>
                        `;
                      }
                      return `
                        <tr class="${rowClass}">
                          <td class="credit-title-cell">${row.title}</td>
                          <td colspan="2" class="credit-val-single">${row.credits}</td>
                        </tr>
                      `;
                    })
                    .join("")}
                </tbody>
              </table>
            </div>

            <div style="margin-top: 20px; background: var(--bg-body); border: 1px solid var(--border); border-radius: 12px; padding: 16px;">
              <h3 style="font-size: 1.02rem; margin-bottom: 8px;">คุณสมบัติผู้เข้าศึกษา</h3>
              <ul class="card-list" style="margin: 0;">
                ${d.admissionQuals.map(function (q) { return `<li>${q}</li>`; }).join("")}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ผลลัพธ์การเรียนรู้ระดับหลักสูตร (PLOs) และรายชั้นปี (YLOs) -->
    <section class="section section-alt">
      <div class="container">
        ${d.plos && d.plos.length > 0 ? `
          <div class="section-header" style="margin-bottom: 22px;">
            <div>
              <span class="section-tag">Program Learning Outcomes (PLOs)</span>
              <h2 class="section-title">ผลลัพธ์การเรียนรู้ระดับหลักสูตร (PLOs)</h2>
              <p class="section-subtitle">สมรรถนะและผลลัพธ์การเรียนรู้ที่คาดหวังของบัณฑิตเมื่อสำเร็จการศึกษาตามหลักสูตร</p>
            </div>
          </div>

          <div class="plo-grid" style="margin-bottom: 42px;">
            ${d.plos
              .map(function (p) {
                const subsHtml = p.subs && p.subs.length > 0
                  ? `
                    <div class="plo-sublist">
                      ${p.subs
                        .map(function (s) {
                          return `
                            <div class="plo-subitem">
                              <strong>${s.code}:</strong> ${s.desc}
                            </div>
                          `;
                        })
                        .join("")}
                    </div>
                  `
                  : "";
                return `
                  <div class="plo-card">
                    <div class="plo-header">
                      <span class="plo-code">${p.code}</span>
                      ${p.type ? `<span class="plo-type">${p.type}</span>` : ""}
                    </div>
                    <p style="font-size: 0.94rem; color: var(--text-main);">${p.desc}</p>
                    ${subsHtml}
                  </div>
                `;
              })
              .join("")}
          </div>
        ` : ""}

        <div class="section-header" style="margin-bottom: 22px;">
          <div>
            <span class="section-tag">Year Learning Outcomes (YLOs)</span>
            <h2 class="section-title">พัฒนาการทักษะตามชั้นปี (YLOs)</h2>
          </div>
        </div>

        <div class="ylo-grid">
          ${d.ylos
            .map(function (y) {
              return `
                <div class="ylo-card">
                  <span class="badge badge-maroon" style="margin-bottom: 8px;">${y.year}</span>
                  <p style="font-size: 0.92rem; color: var(--text-main);">${y.desc}</p>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    </section>

    <!-- กลุ่มรายวิชาชีพเลือก / เส้นทางต่อยอด (อยู่ต่อจาก YLOs) -->
    ${d.electiveGroups && d.electiveGroups.length > 0 ? `
      <section class="section">
        <div class="container">
          <div class="card">
            <span class="section-tag" style="width: fit-content;">Elective Tracks &amp; Pathways</span>
            <h2 style="font-size: 1.3rem; margin-bottom: 12px;">กลุ่มรายวิชาชีพเลือก / เส้นทางต่อยอด</h2>
            <ul class="card-list" style="margin: 0;">
              ${d.electiveGroups.map(function (g) { return `<li>${g}</li>`; }).join("")}
            </ul>
          </div>
        </div>
      </section>
    ` : ""}

    <!-- ตารางแผนการศึกษา 4 ปี และเทียบโอน ปวส. -->
    ${studyPlansSectionHtml}

    <!-- อาชีพหลังสำเร็จการศึกษา และอาจารย์ผู้รับผิดชอบหลักสูตร -->
    <section class="section">
      <div class="container">
        <div class="grid-2">
          <div class="card">
            <span class="section-tag" style="width: fit-content;">Career Opportunities</span>
            <h2 style="font-size: 1.3rem; margin-bottom: 12px;">อาชีพที่สามารถประกอบได้หลังสำเร็จการศึกษา</h2>
            <ul class="card-list" style="margin: 0;">
              ${d.careers.map(function (c) { return `<li style="margin-bottom: 10px;">${c}</li>`; }).join("")}
            </ul>
          </div>

          <div class="card">
            <span class="section-tag" style="width: fit-content;">Program Committee</span>
            <h2 style="font-size: 1.3rem; margin-bottom: 12px;">อาจารย์ผู้รับผิดชอบหลักสูตร</h2>
            <div style="display: flex; flex-direction: column; gap: 10px;">
              ${d.responsibleFaculty
                .map(function (f) {
                  return `
                    <div style="padding: 10px 14px; border: 1px solid var(--border); border-radius: 10px; background: var(--bg-body);">
                      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px;">
                        <strong style="font-family: 'Prompt', sans-serif;">${f.name}</strong>
                        <span class="badge badge-maroon">${f.role}</span>
                      </div>
                      <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 4px;">${f.degree}</div>
                    </div>
                  `;
                })
                .join("")}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  // ผูกปุ่มสลับแท็บแผนการเรียน 4 ปี / เทียบโอน
  const tabBtns = rootEl.querySelectorAll(".plan-tab-btn");
  tabBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const targetId = btn.getAttribute("data-plan-target");
      tabBtns.forEach(function (b) { b.classList.remove("active"); });
      rootEl.querySelectorAll(".plan-panel").forEach(function (p) { p.classList.remove("active"); });
      btn.classList.add("active");
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add("active");
    });
  });

  // ผูกปุ่มไอคอนเปิดป๊อปอัพแผนผังความเชื่อมโยงรายวิชา (Study Plan Flowchart Modal)
  const chartTriggerBtns = rootEl.querySelectorAll(".plan-chart-icon-btn");
  if (chartTriggerBtns.length > 0 && d.studyPlanCharts) {
    let chartBackdrop = document.getElementById("plan-chart-modal-backdrop");
    if (!chartBackdrop) {
      chartBackdrop = document.createElement("div");
      chartBackdrop.id = "plan-chart-modal-backdrop";
      chartBackdrop.className = "faculty-modal-backdrop";
      chartBackdrop.setAttribute("aria-hidden", "true");
      chartBackdrop.innerHTML = `
        <div class="faculty-modal plan-chart-modal" role="dialog" aria-modal="true" aria-labelledby="plan-chart-modal-title">
          <button type="button" class="faculty-modal-close" id="plan-chart-modal-close" aria-label="ปิดหน้าต่าง">✕</button>
          <div id="plan-chart-modal-body"></div>
        </div>
      `;
      document.body.appendChild(chartBackdrop);

      function closeChartModal() {
        chartBackdrop.classList.remove("open");
        chartBackdrop.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
      }
      document.getElementById("plan-chart-modal-close").addEventListener("click", closeChartModal);
      chartBackdrop.addEventListener("click", function (e) {
        if (e.target === chartBackdrop) closeChartModal();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && chartBackdrop.classList.contains("open")) closeChartModal();
      });
    }

    const chartBodyEl = document.getElementById("plan-chart-modal-body");

    function renderChartModal(activeIdx) {
      const ch = d.studyPlanCharts[activeIdx];
      if (!ch) return;

      const switcherHtml = d.studyPlanCharts.length > 1
        ? `
          <div style="display: flex; flex-wrap: wrap; gap: 8px;">
            ${d.studyPlanCharts
              .map(function (item, idx) {
                return `
                  <button type="button" class="plan-tab-btn ${idx === activeIdx ? 'active' : ''}" data-modal-chart-idx="${idx}" style="padding: 6px 14px; font-size: 0.84rem;">
                    ${item.buttonLabel}
                  </button>
                `;
              })
              .join("")}
          </div>
        `
        : "";

      chartBodyEl.innerHTML = `
        <div style="padding-right: 38px; margin-bottom: 14px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;">
          <div>
            <span class="badge badge-maroon" style="margin-bottom: 4px;">แผนผังความเชื่อมโยงรายวิชา</span>
            <h3 id="plan-chart-modal-title" style="font-size: 1.15rem; color: var(--primary-dark);">${ch.title}</h3>
          </div>
          <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px;">
            ${switcherHtml}
            <a href="${ch.image}" target="_blank" rel="noopener" class="btn btn-outline" style="padding: 6px 12px; font-size: 0.82rem;">🔍 เปิดภาพขนาดเต็ม ↗</a>
          </div>
        </div>
        <div class="plan-chart-img-frame">
          <img src="${ch.image}" alt="${ch.title}" class="plan-chart-modal-img">
        </div>
      `;

      chartBodyEl.querySelectorAll("[data-modal-chart-idx]").forEach(function (swBtn) {
        swBtn.addEventListener("click", function () {
          renderChartModal(parseInt(swBtn.getAttribute("data-modal-chart-idx"), 10));
        });
      });

      chartBackdrop.classList.add("open");
      chartBackdrop.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    chartTriggerBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        renderChartModal(parseInt(btn.getAttribute("data-chart-idx"), 10));
      });
    });
  }

  // ผูกคลิกขยายภาพใบรับรองปริญญาสภาวิศวกรขนาดเต็ม
  const certTrigger = document.getElementById("accreditation-cert-trigger");
  if (certTrigger && d.accreditation) {
    let certBackdrop = document.getElementById("cert-modal-backdrop");
    if (!certBackdrop) {
      certBackdrop = document.createElement("div");
      certBackdrop.id = "cert-modal-backdrop";
      certBackdrop.className = "faculty-modal-backdrop";
      certBackdrop.setAttribute("aria-hidden", "true");
      certBackdrop.innerHTML = `
        <div class="faculty-modal" style="max-width: 900px; padding: 22px;" role="dialog" aria-modal="true" aria-label="${d.accreditation.title}">
          <button type="button" class="faculty-modal-close" id="cert-modal-close" aria-label="ปิดหน้าต่าง">✕</button>
          <h3 style="font-size: 1.2rem; color: var(--primary-dark); margin-bottom: 14px; padding-right: 36px;">${d.accreditation.title} — ${d.accreditation.subtitle}</h3>
          <img src="${d.accreditation.image}" alt="${d.accreditation.title}" style="width: 100%; height: auto; border-radius: 10px; border: 1px solid var(--border);">
        </div>
      `;
      document.body.appendChild(certBackdrop);

      function closeCertModal() {
        certBackdrop.classList.remove("open");
        certBackdrop.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
      }
      document.getElementById("cert-modal-close").addEventListener("click", closeCertModal);
      certBackdrop.addEventListener("click", function (e) {
        if (e.target === certBackdrop) closeCertModal();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && certBackdrop.classList.contains("open")) closeCertModal();
      });
    }

    function openCertModal() {
      certBackdrop.classList.add("open");
      certBackdrop.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
    certTrigger.addEventListener("click", openCertModal);
    certTrigger.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openCertModal();
      }
    });
  }
}

function createSemesterCardHtml(sem) {
  return `
    <div class="semester-card">
      <div class="semester-header">
        <span>${sem.term}</span>
        <span class="badge badge-maroon">${sem.total}</span>
      </div>
      <ul class="semester-list">
        ${sem.courses
          .map(function (item) {
            return `
              <li>
                <span>${item[0]}</span>
                <strong style="white-space: nowrap; color: var(--text-muted);">${item[1]}</strong>
              </li>
            `;
          })
          .join("")}
      </ul>
    </div>
  `;
}

function createNewsCardHtml(n, idx) {
  const hasDetails = Array.isArray(n.details) && n.details.length > 0;
  const isExternal = n.link && n.link.startsWith("http");
  const imgStyle = n.imagePos ? `style="object-position: ${n.imagePos};"` : "";

  if (hasDetails) {
    return `
      <article class="card news-has-modal" data-news-idx="${idx}" role="button" tabindex="0" aria-label="อ่านข่าว ${n.title}">
        <img src="${n.image}" alt="${n.title}" class="card-img" ${imgStyle}>
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
          <span class="badge ${n.badgeClass}">${n.category}</span>
          <span style="font-size: 0.8rem; color: var(--text-muted);">${n.date}</span>
        </div>
        <h3 class="card-title" style="font-size: 1.08rem;">${n.title}</h3>
        <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 14px;">${n.summary}</p>
        <div class="card-footer">
          <span style="color: var(--primary); font-weight: 600;">อ่านรายละเอียดข่าว →</span>
        </div>
      </article>
    `;
  }

  return `
    <article class="card">
      <img src="${n.image}" alt="${n.title}" class="card-img" ${imgStyle}>
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
        <span class="badge ${n.badgeClass}">${n.category}</span>
        <span style="font-size: 0.8rem; color: var(--text-muted);">${n.date}</span>
      </div>
      <h3 class="card-title" style="font-size: 1.08rem;">${n.title}</h3>
      <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 14px;">${n.summary}</p>
      <div class="card-footer">
        <a href="${n.link}" ${isExternal ? 'target="_blank" rel="noopener"' : ''} style="color: var(--primary); font-weight: 600;">
          อ่านเพิ่มเติม ${isExternal ? '↗' : '→'}
        </a>
      </div>
    </article>
  `;
}

function setupNewsModal(containerEl) {
  let backdrop = document.getElementById("news-modal-backdrop");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "news-modal-backdrop";
    backdrop.className = "faculty-modal-backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    backdrop.innerHTML = `
      <div class="faculty-modal news-modal" role="dialog" aria-modal="true" aria-labelledby="news-modal-title">
        <button type="button" class="faculty-modal-close" id="news-modal-close" aria-label="ปิดหน้าต่างข่าว">✕</button>
        <div id="news-modal-content"></div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const closeBtn = document.getElementById("news-modal-close");
    function closeNewsModal() {
      backdrop.classList.remove("open");
      backdrop.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
    if (closeBtn) closeBtn.addEventListener("click", closeNewsModal);
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) closeNewsModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && backdrop.classList.contains("open")) closeNewsModal();
    });
  }

  const contentEl = document.getElementById("news-modal-content");

  function openNewsModal(idx) {
    const n = SITE_DATA.news[idx];
    if (!n) return;

    const bodyLinesHtml = (n.details || [])
      .map(function (line) {
        if (line === "---") {
          return `<hr class="news-modal-divider">`;
        }
        return `<p class="news-modal-line">${line}</p>`;
      })
      .join("");

    const sourceText = n.sourceLabel || "ที่มา: คณะวิศวกรรมศาสตร์และเทคโนโลยีอุตสาหกรรม มกส.";
    const sourceLinkHtml = n.link && n.link.startsWith("http")
      ? `
        <div style="margin-top: 20px; padding-top: 14px; border-top: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
          <span style="font-size: 0.84rem; color: var(--text-muted);">${sourceText}</span>
          <a href="${n.link}" target="_blank" rel="noopener" class="btn btn-outline" style="padding: 7px 14px; font-size: 0.86rem;">เปิดดูโพสต์/ข่าวต้นฉบับ ↗</a>
        </div>
      `
      : "";

    const galleryList = Array.isArray(n.gallery) && n.gallery.length > 1 ? n.gallery : null;
    const galleryThumbsHtml = galleryList
      ? `
        <div class="news-gallery-thumbs">
          ${galleryList
            .map(function (imgUrl, gIdx) {
              return `
                <button type="button" class="news-thumb-btn ${gIdx === 0 ? 'active' : ''}" data-gallery-src="${imgUrl}" aria-label="ดูรูปที่ ${gIdx + 1}">
                  <img src="${imgUrl}" alt="ภาพประกอบ ${gIdx + 1}">
                </button>
              `;
            })
            .join("")}
        </div>
      `
      : "";

    contentEl.innerHTML = `
      <div style="padding-right: 32px; margin-bottom: 12px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px;">
        <span class="badge ${n.badgeClass}">${n.category}</span>
        <span style="font-size: 0.85rem; color: var(--text-muted);">${n.date}</span>
      </div>
      <h2 id="news-modal-title" style="font-size: 1.35rem; margin-bottom: 16px; color: var(--primary-dark);">${n.title}</h2>
      <img src="${n.image}" alt="${n.title}" class="news-modal-img" id="news-modal-main-img">
      ${galleryThumbsHtml}
      <div class="news-modal-body">
        ${bodyLinesHtml}
      </div>
      ${sourceLinkHtml}
    `;

    const mainImgEl = document.getElementById("news-modal-main-img");
    const thumbBtns = contentEl.querySelectorAll(".news-thumb-btn");
    thumbBtns.forEach(function (tBtn) {
      tBtn.addEventListener("click", function () {
        const src = tBtn.getAttribute("data-gallery-src");
        if (mainImgEl && src) mainImgEl.src = src;
        thumbBtns.forEach(function (b) { b.classList.remove("active"); });
        tBtn.classList.add("active");
      });
    });

    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  containerEl.querySelectorAll(".news-has-modal").forEach(function (card) {
    card.addEventListener("click", function () {
      openNewsModal(parseInt(card.getAttribute("data-news-idx"), 10));
    });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openNewsModal(parseInt(card.getAttribute("data-news-idx"), 10));
      }
    });
  });
}

function setupFacultyModal(facultyGridEl) {
  // สร้างโครงสร้างหน้าต่างป๊อปอัพ (Modal) อัตโนมัติ
  let backdrop = document.getElementById("faculty-modal-backdrop");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "faculty-modal-backdrop";
    backdrop.className = "faculty-modal-backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    backdrop.innerHTML = `
      <div class="faculty-modal" role="dialog" aria-modal="true" aria-labelledby="faculty-modal-title">
        <button type="button" class="faculty-modal-close" id="faculty-modal-close" aria-label="ปิดหน้าต่าง">✕</button>
        <div id="faculty-modal-content"></div>
      </div>
    `;
    document.body.appendChild(backdrop);
  }

  const contentEl = document.getElementById("faculty-modal-content");
  const closeBtn = document.getElementById("faculty-modal-close");

  function closeModal() {
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function openModal(idx) {
    const person = SITE_DATA.faculty[idx];
    if (!person) return;

    const nameTH = person.nameTH || person.name || "";
    const nameEN = person.nameEN || "";
    const positionHtml = person.position
      ? `<div style="margin-top: 8px;"><span class="badge badge-maroon">${person.position}</span></div>`
      : "";

    const contactItems = [];
    if (person.email) {
      contactItems.push(`<div><strong>อีเมล:</strong> <a href="mailto:${person.email}" style="color: var(--primary); text-decoration: underline;">${person.email}</a></div>`);
    }
    if (person.phone) {
      contactItems.push(`<div><strong>โทรศัพท์:</strong> ${person.phone}</div>`);
    }
    if (person.office) {
      contactItems.push(`<div><strong>สถานที่ติดต่อ:</strong> ${person.office}</div>`);
    }
    const contactHtml = contactItems.length > 0
      ? `<div class="faculty-modal-contact">${contactItems.join("")}</div>`
      : "";

    const eduListHtml = person.educationHistory && person.educationHistory.length > 0
      ? `
        <ul class="faculty-edu-list">
          ${person.educationHistory
            .map(function (ed) {
              return `
                <li class="faculty-edu-item">
                  <div class="faculty-edu-degree">${ed.degree}</div>
                  <div class="faculty-edu-inst">${ed.institute}</div>
                </li>
              `;
            })
            .join("")}
        </ul>
      `
      : `<p style="color: var(--text-muted); font-size: 0.92rem;">-</p>`;

    const hasResearch = person.researchUrl && person.researchUrl !== "-" && person.researchUrl !== "#";
    const researchHtml = hasResearch
      ? `
        <a href="${person.researchUrl}" target="_blank" rel="noopener" class="btn btn-primary" style="width: 100%; justify-content: center;">
          🔗 ดูผลงานวิจัยบน Google Scholar ↗
        </a>
        <div style="margin-top: 6px; font-size: 0.8rem; color: var(--text-muted); word-break: break-all; text-align: center;">
          <a href="${person.researchUrl}" target="_blank" rel="noopener" style="text-decoration: underline;">${person.researchUrl}</a>
        </div>
      `
      : `<div class="faculty-research-empty">ยังไม่มีลิงก์ฐานข้อมูลผลงานวิจัยออนไลน์ (-)</div>`;

    contentEl.innerHTML = `
      <div class="faculty-modal-header">
        <div class="faculty-modal-photo-box">
          <img src="${person.image}" alt="${nameTH}" class="faculty-modal-photo">
        </div>
        <div class="faculty-modal-heading">
          <h2 id="faculty-modal-title" class="faculty-modal-name-th">${nameTH}</h2>
          <div class="faculty-modal-name-en">${nameEN}</div>
          ${positionHtml}
          ${contactHtml}
        </div>
      </div>

      <div class="faculty-modal-section">
        <h3 class="faculty-modal-section-title">🎓 ประวัติการศึกษา</h3>
        ${eduListHtml}
      </div>

      <div class="faculty-modal-section" style="margin-bottom: 0;">
        <h3 class="faculty-modal-section-title">📚 ผลงานวิจัย (Research Profile)</h3>
        ${researchHtml}
      </div>
    `;

    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  facultyGridEl.querySelectorAll(".faculty-card").forEach(function (card) {
    card.addEventListener("click", function () {
      const idx = parseInt(card.getAttribute("data-faculty-idx"), 10);
      openModal(idx);
    });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const idx = parseInt(card.getAttribute("data-faculty-idx"), 10);
        openModal(idx);
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }
  backdrop.addEventListener("click", function (e) {
    if (e.target === backdrop) {
      closeModal();
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && backdrop.classList.contains("open")) {
      closeModal();
    }
  });
}

// =====================================================================
// ฟังก์ชันแสดงผลหน้าห้องปฏิบัติการและสิ่งสนับสนุนการเรียนรู้ (labs.html)
// แยกหมวดหมู่ตามเอกสาร 1.1 - 1.10 และหมวดซอฟต์แวร์ 1.11 พร้อมป๊อปอัพขยายรูปภาพ
// =====================================================================
function renderLabsPage(rootEl) {
  const labs = Array.isArray(SITE_DATA.labs) ? SITE_DATA.labs : [];
  const software = SITE_DATA.labSoftware || null;

  const totalRooms = labs.length;
  const totalEquipment = labs.reduce(function (sum, r) {
    return sum + (Array.isArray(r.equipment) ? r.equipment.length : 0);
  }, 0);
  const totalPlans = labs.filter(function (r) { return Boolean(r.floorPlan); }).length;
  const totalSoftware = software && Array.isArray(software.items) ? software.items.length : 0;

  const filterButtonsHtml = [
    `<button type="button" class="filter-btn lab-filter-btn active" data-lab-target="all">ทั้งหมด (${totalRooms} ห้องปฏิบัติการ)</button>`
  ]
    .concat(
      labs.map(function (lab) {
        return `<button type="button" class="filter-btn lab-filter-btn" data-lab-target="${lab.id}">${lab.shortNav || (lab.code + " " + lab.roomBadge)}</button>`;
      })
    )
    .concat(
      software
        ? [`<button type="button" class="filter-btn lab-filter-btn" data-lab-target="lab-software">${software.code} ซอฟต์แวร์วิศวกรรม</button>`]
        : []
    )
    .join("");

  const roomsHtml = labs
    .map(function (lab, roomIdx) {
      const eqList = Array.isArray(lab.equipment) ? lab.equipment : [];
      const hasPlan = Boolean(lab.floorPlan);
      const legendItems = Array.isArray(lab.planLegend) ? lab.planLegend : [];

      const floorPlanHtml = hasPlan
        ? `
          <div class="lab-plan-box">
            <div class="lab-plan-preview"
                 role="button"
                 tabindex="0"
                 data-zoom-src="${lab.floorPlan}"
                 data-zoom-title="แผนผัง${lab.title} (${lab.roomBadge})"
                 data-zoom-sub="${lab.location}">
              <img src="${lab.floorPlan}" alt="แผนผัง ${lab.title}" class="lab-plan-img" loading="lazy">
              <div class="lab-plan-zoom-hint">🔍 คลิกเพื่อขยายดูแผนผังห้องปฏิบัติการขนาดใหญ่</div>
            </div>
            <div class="lab-plan-legend">
              <div class="lab-plan-legend-title">🗺️ รายการครุภัณฑ์และโซนพื้นที่ตามแผนผังห้อง</div>
              <ul class="lab-legend-list">
                ${legendItems.map(function (item) { return `<li>${item}</li>`; }).join("")}
              </ul>
            </div>
          </div>
        `
        : "";

      const practiceSummaryHtml = Array.isArray(lab.practiceSummary) && lab.practiceSummary.length > 0
        ? `
          <div class="lab-practice-banner">
            <div class="lab-practice-banner-title">🛠️ หัวข้อปฏิบัติการหลักประจำห้องปฏิบัติการ</div>
            <div class="lab-practice-chips">
              ${lab.practiceSummary.map(function (p) { return `<span class="lab-practice-chip">${p}</span>`; }).join("")}
            </div>
          </div>
        `
        : "";

      const isSingleEq = eqList.length === 1;
      const eqCardsHtml = eqList
        .map(function (eq, eqIdx) {
          const imgs = Array.isArray(eq.images) && eq.images.length > 0 ? eq.images : [];
          const firstImg = imgs[0] || "";
          const cardKey = `r${roomIdx}-e${eqIdx}`;

          const thumbsHtml = imgs.length > 1
            ? `
              <div class="lab-eq-thumbs" data-card-key="${cardKey}">
                ${imgs
                  .map(function (imgSrc, imgIdx) {
                    return `
                      <button type="button"
                              class="lab-eq-thumb-btn ${imgIdx === 0 ? "active" : ""}"
                              data-thumb-src="${imgSrc}"
                              data-thumb-idx="${imgIdx}"
                              aria-label="ดูรูปที่ ${imgIdx + 1} ของ ${eq.name}">
                        <img src="${imgSrc}" alt="${eq.name} รูปที่ ${imgIdx + 1}" loading="lazy">
                      </button>
                    `;
                  })
                  .join("")}
              </div>
            `
            : "";

          const photoCountBadge = imgs.length > 1
            ? `<span class="lab-photo-count">📷 ${imgs.length} ภาพ</span>`
            : "";

          const topicsHtml = Array.isArray(eq.topics) && eq.topics.length > 0
            ? `
              <div class="lab-eq-topics-label">หัวข้อปฏิบัติการ</div>
              <ol class="lab-eq-topics-list">
                ${eq.topics.map(function (t) { return `<li>${t}</li>`; }).join("")}
              </ol>
            `
            : "";

          return `
            <article class="lab-eq-card ${isSingleEq ? "lab-eq-card-single" : ""}" data-card-key="${cardKey}">
              <div class="lab-eq-media">
                <div class="lab-eq-img-wrap"
                     role="button"
                     tabindex="0"
                     data-eq-room="${roomIdx}"
                     data-eq-idx="${eqIdx}"
                     data-active-img="0"
                     aria-label="ขยายรูปภาพ ${eq.name}">
                  <img src="${firstImg}" alt="${eq.name}" class="lab-eq-main-img" loading="lazy">
                  ${photoCountBadge}
                  <span class="lab-eq-zoom-pill">🔍 คลิกขยาย</span>
                </div>
                ${thumbsHtml}
              </div>
              <div class="lab-eq-body">
                <h4 class="lab-eq-title">${eq.name}</h4>
                ${topicsHtml}
              </div>
            </article>
          `;
        })
        .join("");

      return `
        <section id="${lab.id}" class="lab-room-section" data-lab-section="${lab.id}">
          <div class="lab-room-header">
            <div class="lab-room-badges">
              <span class="lab-code-pill">หมวดห้อง ${lab.code}</span>
              <span class="badge badge-blue">${lab.roomBadge}</span>
              <span class="badge badge-maroon">ครุภัณฑ์/ชุดทดลอง ${eqList.length} รายการ</span>
            </div>
            <h2 class="lab-room-title-th">${lab.title}</h2>
            <div class="lab-room-title-en">${lab.titleEN}</div>
            <div class="lab-room-location">📍 <strong>สถานที่ตั้ง:</strong> ${lab.location}</div>
          </div>

          ${floorPlanHtml}
          ${practiceSummaryHtml}

          <div class="lab-eq-section-head">
            <h3>รายการอุปกรณ์ / ชุดทดลอง และหัวข้อปฏิบัติการ</h3>
          </div>
          <div class="lab-eq-grid ${isSingleEq ? "lab-eq-grid-single" : ""}">
            ${eqCardsHtml}
          </div>
        </section>
      `;
    })
    .join("");

  const softwareHtml = software
    ? `
      <section id="lab-software" class="lab-room-section lab-software-section" data-lab-section="lab-software">
        <div class="lab-room-header">
          <div class="lab-room-badges">
            <span class="lab-code-pill">หมวด ${software.code}</span>
            <span class="badge badge-blue">Software สนับสนุนการเรียนการสอน</span>
          </div>
          <h2 class="lab-room-title-th">${software.title}</h2>
          <p class="lab-software-sub">${software.subtitle}</p>
        </div>
        <div class="lab-software-grid">
          ${software.items
            .map(function (sw) {
              return `
                <article class="lab-sw-card">
                  <div class="lab-sw-top">
                    <span class="lab-sw-code">${sw.code}</span>
                    <span class="lab-sw-cat">${sw.category}</span>
                  </div>
                  <h3 class="lab-sw-name">${sw.name}</h3>
                  <p class="lab-sw-desc">${sw.desc}</p>
                </article>
              `;
            })
            .join("")}
        </div>
      </section>
    `
    : "";

  rootEl.innerHTML = `
    <div class="lab-stats-strip">
      <div class="lab-stat-item">
        <div class="lab-stat-num">${totalRooms}</div>
        <div class="lab-stat-label">หมวดห้องปฏิบัติการ</div>
      </div>
      <div class="lab-stat-item">
        <div class="lab-stat-num">${totalEquipment}</div>
        <div class="lab-stat-label">ชุดครุภัณฑ์และเครื่องมือทดลอง</div>
      </div>
      <div class="lab-stat-item">
        <div class="lab-stat-num">${totalPlans}</div>
        <div class="lab-stat-label">แผนผังห้องปฏิบัติการมาตรฐาน</div>
      </div>
    </div>

    <div class="lab-filter-panel">
      <div class="lab-filter-label">🗂️ เลือกดูตามหมวดห้องปฏิบัติการ:</div>
      <div class="filter-bar lab-filter-bar" role="tablist" aria-label="หมวดห้องปฏิบัติการ">
        ${filterButtonsHtml}
      </div>
    </div>

    <div id="labs-sections-container">
      ${roomsHtml}
      ${softwareHtml}
    </div>
  `;

  // ระบบกรองหมวดห้องปฏิบัติการ (แสดงทั้งหมด หรือเฉพาะหมวดห้องที่เลือก)
  const filterBtns = rootEl.querySelectorAll(".lab-filter-btn");
  const sectionEls = rootEl.querySelectorAll("[data-lab-section]");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const target = btn.getAttribute("data-lab-target");
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");

      sectionEls.forEach(function (sec) {
        if (target === "all" || sec.getAttribute("data-lab-section") === target) {
          sec.style.display = "";
        } else {
          sec.style.display = "none";
        }
      });
    });
  });

  // ระบบสลับรูปย่อยในการ์ดอุปกรณ์ที่มีหลายมุมมอง
  rootEl.querySelectorAll(".lab-eq-thumbs").forEach(function (thumbGroup) {
    const card = thumbGroup.closest(".lab-eq-card");
    if (!card) return;
    const mainWrap = card.querySelector(".lab-eq-img-wrap");
    const mainImg = card.querySelector(".lab-eq-main-img");
    const btns = thumbGroup.querySelectorAll(".lab-eq-thumb-btn");

    btns.forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        const newSrc = btn.getAttribute("data-thumb-src");
        const newIdx = btn.getAttribute("data-thumb-idx") || "0";
        if (mainImg && newSrc) {
          mainImg.src = newSrc;
        }
        if (mainWrap) {
          mainWrap.setAttribute("data-active-img", newIdx);
        }
        btns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
      });
    });
  });

  // ระบบป๊อปอัพ (Lightbox Modal) สำหรับขยายดูแผนผังห้องและรูปภาพอุปกรณ์พร้อมหัวข้อปฏิบัติการ
  setupLabsLightbox(rootEl, labs);
}

function setupLabsLightbox(rootEl, labs) {
  let backdrop = document.getElementById("lab-modal-backdrop");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "lab-modal-backdrop";
    backdrop.className = "faculty-modal-backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    backdrop.innerHTML = `
      <div class="faculty-modal plan-chart-modal lab-lightbox-modal" role="dialog" aria-modal="true" aria-labelledby="lab-modal-title">
        <button type="button" class="faculty-modal-close" id="lab-modal-close" aria-label="ปิดหน้าต่าง">✕</button>
        <div id="lab-modal-content"></div>
      </div>
    `;
    document.body.appendChild(backdrop);
  }

  const contentEl = document.getElementById("lab-modal-content");
  const closeBtn = document.getElementById("lab-modal-close");

  function closeModal() {
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function openPlanModal(src, title, sub) {
    contentEl.innerHTML = `
      <div style="padding-right: 42px; margin-bottom: 14px;">
        <span class="badge badge-blue" style="margin-bottom: 6px;">แผนผังห้องปฏิบัติการ</span>
        <h3 id="lab-modal-title" style="font-size: 1.2rem; color: var(--primary-dark); margin-bottom: 4px;">${title}</h3>
        <div style="font-size: 0.9rem; color: var(--text-muted);">📍 ${sub}</div>
      </div>
      <div class="plan-chart-img-frame" style="background: #FFFFFF;">
        <img src="${src}" alt="${title}" class="plan-chart-modal-img">
      </div>
    `;
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function openEquipmentModal(roomIdx, eqIdx, startImgIdx) {
    const lab = labs[roomIdx];
    if (!lab || !lab.equipment || !lab.equipment[eqIdx]) return;
    const eq = lab.equipment[eqIdx];
    const imgs = Array.isArray(eq.images) ? eq.images : [];
    let currentIdx = Math.max(0, Math.min(imgs.length - 1, startImgIdx || 0));

    function renderEqModalInner() {
      const thumbsHtml = imgs.length > 1
        ? `
          <div class="lab-modal-thumbs">
            ${imgs
              .map(function (src, idx) {
                return `
                  <button type="button" class="lab-modal-thumb ${idx === currentIdx ? "active" : ""}" data-modal-img-idx="${idx}">
                    <img src="${src}" alt="${eq.name} ภาพที่ ${idx + 1}">
                  </button>
                `;
              })
              .join("")}
          </div>
        `
        : "";

      const topicsHtml = Array.isArray(eq.topics) && eq.topics.length > 0
        ? `
          <div class="lab-modal-topics">
            <div class="lab-eq-topics-label" style="margin-bottom: 6px;">หัวข้อปฏิบัติการ</div>
            <ol class="lab-eq-topics-list">
              ${eq.topics.map(function (t) { return `<li>${t}</li>`; }).join("")}
            </ol>
          </div>
        `
        : "";

      contentEl.innerHTML = `
        <div style="padding-right: 42px; margin-bottom: 14px;">
          <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 6px;">
            <span class="badge badge-maroon">หมวดห้อง ${lab.code}</span>
            <span class="badge badge-blue">${lab.roomBadge}</span>
          </div>
          <h3 id="lab-modal-title" style="font-size: 1.22rem; color: var(--primary-dark); margin-bottom: 2px;">${eq.name}</h3>
          <div style="font-size: 0.88rem; color: var(--text-muted);">${lab.title} • ${lab.location}</div>
        </div>
        <div class="lab-modal-img-stage">
          <img src="${imgs[currentIdx] || ""}" alt="${eq.name}" class="lab-modal-main-img">
        </div>
        ${thumbsHtml}
        ${topicsHtml}
      `;

      contentEl.querySelectorAll("[data-modal-img-idx]").forEach(function (b) {
        b.addEventListener("click", function () {
          currentIdx = parseInt(b.getAttribute("data-modal-img-idx"), 10) || 0;
          renderEqModalInner();
        });
      });
    }

    renderEqModalInner();
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  rootEl.querySelectorAll(".lab-plan-preview").forEach(function (el) {
    function trigger() {
      openPlanModal(
        el.getAttribute("data-zoom-src"),
        el.getAttribute("data-zoom-title"),
        el.getAttribute("data-zoom-sub")
      );
    }
    el.addEventListener("click", trigger);
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        trigger();
      }
    });
  });

  rootEl.querySelectorAll(".lab-eq-img-wrap").forEach(function (el) {
    function trigger() {
      const rIdx = parseInt(el.getAttribute("data-eq-room"), 10);
      const eIdx = parseInt(el.getAttribute("data-eq-idx"), 10);
      const activeIdx = parseInt(el.getAttribute("data-active-img") || "0", 10);
      openEquipmentModal(rIdx, eIdx, activeIdx);
    }
    el.addEventListener("click", trigger);
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        trigger();
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }
  backdrop.addEventListener("click", function (e) {
    if (e.target === backdrop) {
      closeModal();
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && backdrop.classList.contains("open")) {
      closeModal();
    }
  });
}
