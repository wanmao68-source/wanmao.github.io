:root {
  --bg-color: #f8fafc;
  --card-bg: #ffffff;
  --text-main: #0f172a;
  --text-sub: #475569;
  --accent: #0284c7;
}

* {
  box-sizing: border-box;
}

body {
  background-color: var(--bg-color);
  color: var(--text-main);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  margin: 0;
  padding: 0 20px 60px;
  line-height: 1.6;
}

header {
  position: relative;
  text-align: center;
  padding: 60px 0 40px;
  overflow: hidden;
}

.header-layout,
.top-nav-btn {
  position: relative;
  z-index: 2;
}

.top-nav-btn {
  position: absolute;
  top: 24px;
  right: 24px;
  background-color: #ffffff;
  color: #0284c7;
  border: 1px solid #bae6fd;
  padding: 10px 18px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: bold;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08);
  transition: all 0.2s ease;
  z-index: 10;
}

.top-nav-btn:hover {
  background-color: #0284c7;
  color: #ffffff;
  transform: translateY(-2px);
}

.globe-bg {
  position: absolute;
  top: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 380px;
  height: 380px;
  pointer-events: none;
  z-index: 1;
  opacity: 0.72;
}

.globe-sphere {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 28%, #bae6fd 0%, #38bdf8 48%, #0284c7 88%, #0369a1 100%);
  box-shadow:
    inset -30px -30px 60px rgba(3, 105, 161, 0.45),
    inset 15px 15px 35px rgba(255, 255, 255, 0.65),
    0 12px 45px rgba(2, 132, 199, 0.25);
  position: relative;
  overflow: hidden;
}

.globe-continents {
  position: absolute;
  top: 0;
  left: 0;
  width: 200%;
  height: 100%;
  animation: continentRotate 16s linear infinite;
}

.globe-sphere::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background-image:
    repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0px, rgba(255, 255, 255, 0.25) 1px, transparent 1px, transparent 42px),
    repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.2) 0px, rgba(255, 255, 255, 0.2) 1px, transparent 1px, transparent 42px);
}

.globe-orbit {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 480px;
  height: 160px;
  margin-top: -80px;
  margin-left: -240px;
  border: 2px dashed rgba(2, 132, 199, 0.55);
  border-radius: 50%;
  transform: rotate(-15deg);
}

.orbit-plane {
  position: absolute;
  top: -14px;
  left: 50%;
  font-size: 24px;
  filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.2));
  animation: planeFly 7s linear infinite;
}

@keyframes continentRotate {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

@keyframes planeFly {
  0% { transform: translateX(-220px) translateY(35px) scale(0.85); opacity: 0.5; }
  50% { transform: translateX(0px) translateY(-10px) scale(1.2); opacity: 1; }
  100% { transform: translateX(220px) translateY(35px) scale(0.85); opacity: 0.5; }
}

.header-layout {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 240px minmax(0, 560px) 240px;
  align-items: center;
  justify-content: center;
  gap: 28px;
}

.side-panel {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 18px;
  padding: 20px 18px;
  text-align: left;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
}

.side-badge {
  font-size: 10px;
  font-weight: bold;
  letter-spacing: 0.12em;
  color: #0284c7;
  margin-bottom: 8px;
}

.side-panel h3 {
  margin: 0 0 14px;
  font-size: 16px;
  color: #0f172a;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 10px;
}

.side-stat {
  display: flex;
  flex-direction: column;
  margin-bottom: 10px;
  font-size: 12px;
}

.side-stat span {
  color: #64748b;
  font-size: 11px;
}

.side-stat strong {
  color: #1e293b;
  font-size: 13px;
}

.side-pick-item {
  background-color: #f1f5f9;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 10px 12px;
  margin-bottom: 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.pick-tag {
  font-size: 11px;
  color: #0284c7;
  font-weight: bold;
}

.side-pick-item strong {
  font-size: 13px;
  color: #1e293b;
  line-height: 1.4;
}

.side-more-btn {
  display: block;
  text-align: center;
  margin-top: 12px;
  padding: 8px;
  border-radius: 10px;
  background-color: #e0f2fe;
  color: #0284c7;
  border: 1px solid #bae6fd;
  font-size: 12px;
  font-weight: bold;
  text-decoration: none;
  transition: all 0.2s ease;
}

.side-more-btn:hover {
  background-color: #0284c7;
  color: #ffffff;
}

.subtitle {
  color: #0284c7;
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 0.2em;
  margin: 0 0 8px;
}

header h1 {
  font-size: 32px;
  margin: 0 0 12px;
  color: #0f172a;
}

.description {
  color: #475569;
  font-size: 14px;
  max-width: 500px;
  margin: 0 auto 30px;
}

.route-planner {
  max-width: 540px;
  margin: 0 auto 14px;
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
}

.route-inputs {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.route-row {
  display: flex;
  align-items: center;
  gap: 10px;
  background-color: #f1f5f9;
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
}

.route-row:focus-within {
  border-color: #0284c7;
  background-color: #ffffff;
}

.badge {
  font-size: 11px;
  font-weight: bold;
  padding: 3px 8px;
  border-radius: 6px;
  white-space: nowrap;
}

.badge.dep {
  background-color: #0284c7;
  color: #ffffff;
}

.badge.arr {
  background-color: #e11d48;
  color: #ffffff;
}

.route-row input {
  width: 100%;
  background: transparent;
  border: none;
  color: #0f172a;
  font-size: 14px;
  outline: none;
}

.swap-btn {
  background-color: #f1f5f9;
  color: #0284c7;
  border: 1px solid #cbd5e1;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  font-size: 18px;
  cursor: pointer;
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.swap-btn:hover {
  background-color: #0284c7;
  color: #ffffff;
  transform: rotate(180deg);
}

.route-result {
  max-width: 540px;
  margin: 0 auto 28px;
  background: linear-gradient(135deg, #f0f9ff, #ffffff);
  border: 1px solid #bae6fd;
  border-radius: 14px;
  padding: 14px 20px;
  text-align: left;
  box-shadow: 0 4px 12px rgba(2, 132, 199, 0.06);
}

.route-result-header {
  font-size: 13px;
  color: #475569;
  margin-bottom: 4px;
}

.route-result-price {
  font-size: 20px;
  font-weight: bold;
  color: #0284c7;
  margin: 2px 0;
}

.route-result-detail {
  font-size: 12px;
  color: #334155;
}

.history-wrapper {
  max-width: 540px;
  margin: -18px auto 24px;
  text-align: right;
  position: relative;
}

.history-toggle-btn {
  background-color: #ffffff;
  color: #475569;
  border: 1px solid #cbd5e1;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.history-toggle-btn:hover {
  border-color: #0284c7;
  color: #0284c7;
}

.history-box {
  display: none;
  margin-top: 8px;
  padding: 12px;
  background-color: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  flex-direction: column;
  gap: 6px;
  text-align: left;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.1);
}

.history-box.open {
  display: flex;
}

.history-chip {
  width: 100%;
  text-align: left;
  background-color: #f1f5f9;
  color: #0f172a;
  border: 1px solid #cbd5e1;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.history-chip:hover {
  border-color: #0284c7;
  color: #0284c7;
  background-color: #f0f9ff;
}

.history-clear {
  background: transparent;
  border: none;
  color: #64748b;
  font-size: 11px;
  cursor: pointer;
  align-self: flex-end;
  margin-top: 4px;
  text-decoration: underline;
}
.search-box {
  max-width: 500px;
  margin: 0 auto 14px;
}

.search-box input {
  width: 100%;
  padding: 14px 20px;
  border-radius: 999px;
  border: 1px solid #cbd5e1;
  background-color: #ffffff;
  color: #0f172a;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.search-box input:focus {
  border-color: #0284c7;
  box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.15);
}

.count-text {
  color: #0284c7;
  font-size: 13px;
  font-weight: bold;
  margin: 0 0 20px;
}

.filter-buttons {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}

.filter-btn {
  background-color: #ffffff;
  color: #475569;
  border: 1px solid #cbd5e1;
  padding: 8px 18px;
  border-radius: 999px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-btn:hover {
  border-color: #0284c7;
  color: #0284c7;
}

.filter-btn.active {
  background-color: #0284c7;
  color: #ffffff;
  font-weight: bold;
  border-color: #0284c7;
}

.flag-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 24px;
  max-width: 1100px;
  margin: 0 auto;
}

.flag-card {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 16px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.04);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.flag-card:hover {
  transform: translateY(-6px);
  border-color: #0284c7;
  box-shadow: 0 12px 24px rgba(15, 23, 42, 0.1);
}

.flag-card .flag-box {
  width: 100%;
  height: 140px;
  border-radius: 8px;
  overflow: hidden;
  display: block;
  background-color: #f1f5f9 !important;
}

.flag-card .flag-box svg {
  width: 100%;
  height: 100%;
  display: block;
}

.flag-card-info {
  padding-top: 14px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}

.flag-card h2 {
  margin: 0;
  font-size: 16px;
  line-height: 1.3;
  color: #0f172a;
}

.region-tag {
  font-size: 11px;
  background-color: #f1f5f9;
  color: #0284c7;
  font-weight: bold;
  padding: 3px 8px;
  border-radius: 6px;
}

/* 詳細ポップアップ（モーダル） */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(15, 23, 42, 0.65);
  backdrop-filter: blur(5px);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease;
  z-index: 1000;
}

.modal-overlay.open {
  opacity: 1;
  pointer-events: auto;
}

.modal-content {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  max-width: 540px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  transform: scale(0.95);
  transition: transform 0.25s ease;
  box-shadow: 0 20px 40px rgba(15, 23, 42, 0.2);
}

.modal-overlay.open .modal-content {
  transform: scale(1);
}

.close-btn {
  position: absolute;
  top: 14px;
  right: 14px;
  background: rgba(15, 23, 42, 0.7);
  color: #ffffff;
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  font-size: 22px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 5;
}

.modal-content .modal-flag-box {
  width: 100%;
  height: 200px;
  overflow: hidden;
  display: block;
  background-color: #f1f5f9 !important;
}

.modal-content .modal-flag-box > div {
  background-color: #f1f5f9 !important;
}

.modal-body {
  padding: 24px;
}

.modal-region {
  color: #0284c7;
  font-size: 12px;
  font-weight: bold;
}

.modal-body h2 {
  margin: 4px 0;
  font-size: 26px;
  color: #0f172a;
}

.modal-capital {
  color: #475569;
  font-size: 14px;
  margin: 0 0 18px;
}

.modal-photo-box {
  margin: 0 0 18px;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid #cbd5e1;
  background-color: #f1f5f9;
}

.modal-photo-box img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
  transition: transform 0.3s ease;
}

.modal-photo-box:hover img {
  transform: scale(1.03);
}

.modal-photo-caption {
  display: block;
  padding: 8px 12px;
  font-size: 11px;
  color: #475569;
  background-color: #f8fafc;
  border-top: 1px solid #e2e8f0;
}

.info-box {
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  padding: 16px;
  border-radius: 12px;
  margin-bottom: 14px;
}

.info-box h3 {
  margin: 0 0 6px;
  font-size: 14px;
  color: #0284c7;
}

.info-box p {
  margin: 0;
  font-size: 14px;
  color: #1e293b;
}

.travel-box {
  border: 1px solid #7dd3fc;
  background: linear-gradient(145deg, #f0f9ff, #e0f2fe);
}

.travel-box h3 {
  color: #0369a1;
}

.travel-cost {
  font-size: 17px !important;
  font-weight: bold;
  color: #0284c7 !important;
  margin-bottom: 4px !important;
}

.travel-time {
  font-size: 12px !important;
  color: #334155 !important;
}

.country-guide-card {
  background-color: #ffffff !important;
  border-color: #e2e8f0 !important;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06) !important;
}

.guide-section {
  background-color: #f8fafc !important;
  border-color: #e2e8f0 !important;
}

.guide-tagline {
  background-color: #f1f5f9 !important;
  border-color: #cbd5e1 !important;
  color: #334155 !important;
}

.guide-item-title {
  color: #0f172a !important;
}

.back-nav-btn {
  background-color: #ffffff !important;
  border-color: #cbd5e1 !important;
  color: #0f172a !important;
}

.dest-banner {
  background: #f0f9ff !important;
  border-color: #bae6fd !important;
  color: #0f172a !important;
}

@media (max-width: 1100px) {
  .header-layout {
    grid-template-columns: 1fr;
  }
  .side-panel {
    display: none;
  }
  .top-nav-btn {
    position: static;
    display: inline-block;
    margin-bottom: 20px;
  }
}

