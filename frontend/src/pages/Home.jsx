import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaArrowRight,
  FaBell,
  FaBolt,
  FaBuilding,
  FaCalendarAlt,
  FaCamera,
  FaCheckCircle,
  FaClipboardList,
  FaHeadset,
  FaPaintBrush,
  FaShieldAlt,
  FaSignInAlt,
  FaSignOutAlt,
  FaStar,
  FaUtensils,
} from "react-icons/fa";

import api from "../services/api";

export default function Home() {
  const navigate = useNavigate();

  const [platformSettings, setPlatformSettings] = useState({
    websiteName: "Event ECE",
    supportEmail: "",
    supportPhone: "",
    companyAddress: "",
  });

  const token = localStorage.getItem("token");

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch (error) {
    console.error("Invalid user data:", error);

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    user = null;
  }

  const isLoggedIn = Boolean(
    token && user && (user._id || user.id)
  );

  const isAdmin =
    user?.role === "admin" ||
    user?.role === "super_admin";

  const isCustomer = user?.role === "customer";
  const isVendor = user?.role === "vendor";

  useEffect(() => {
    fetchPlatformSettings();
  }, []);

  const fetchPlatformSettings = async () => {
    try {
      const response = await api.get("/settings");

      if (response.data?.platform) {
        setPlatformSettings({
          websiteName:
            response.data.platform.websiteName ||
            "Event ECE",

          supportEmail:
            response.data.platform.supportEmail ||
            "",

          supportPhone:
            response.data.platform.supportPhone ||
            "",

          companyAddress:
            response.data.platform.companyAddress ||
            "",
        });
      }
    } catch (error) {
      console.error(
        "Failed to fetch platform settings:",
        error
      );
    }
  };

  // =====================================================
  // LOGIN
  // =====================================================

  const handleLogin = () => {
    navigate("/login");
  };

  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", {
      replace: true,
    });
  };

  // =====================================================
  // EXPLORE SERVICES
  // =====================================================

  const handleExploreServices = () => {
    // Logged-out users must login first
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    // Admin and Super Admin go to bookings
    if (isAdmin) {
      navigate("/admin/bookings");
      return;
    }

    // Vendor goes to vendor services
    if (isVendor) {
      navigate("/vendor/services");
      return;
    }

    // Customer goes to customer services
    if (isCustomer) {
      navigate("/customer/services");
      return;
    }

    // Unknown role
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", {
      replace: true,
    });
  };

  // =====================================================
  // ADMIN BOOKINGS
  // =====================================================

  const handleBookings = () => {
    if (!isLoggedIn || !isAdmin) {
      navigate("/login");
      return;
    }

    navigate("/admin/bookings");
  };

  // =====================================================
  // GET STARTED
  // =====================================================

  const handleGetStarted = () => {
    navigate("/register");
  };

  const categories = [
    {
      title: "Wedding Halls",
      description:
        "Discover elegant venues for unforgettable celebrations.",
      icon: <FaBuilding />,
    },
    {
      title: "Photography",
      description:
        "Capture every special moment with professional photographers.",
      icon: <FaCamera />,
    },
    {
      title: "Catering",
      description:
        "Choose delicious menus and trusted catering professionals.",
      icon: <FaUtensils />,
    },
    {
      title: "Decoration",
      description:
        "Transform your venue with creative and stylish decorators.",
      icon: <FaPaintBrush />,
    },
  ];

  const features = [
    {
      title: "Verified Vendors",
      description:
        "Connect with approved and trusted event service providers.",
      icon: <FaShieldAlt />,
    },
    {
      title: "Simple Booking",
      description:
        "Choose services and track your booking through an easy process.",
      icon: <FaBolt />,
    },
    {
      title: "Reliable Support",
      description:
        "Get assistance throughout your complete event journey.",
      icon: <FaHeadset />,
    },
  ];

  return (
    <div style={styles.page}>
      <style>
        {`
          * {
            box-sizing: border-box;
          }

          html {
            scroll-behavior: smooth;
          }

          body {
            margin: 0;
          }

          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(28px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes floatCard {
            0%, 100% {
              transform: translateY(0) rotate(1deg);
            }

            50% {
              transform: translateY(-12px) rotate(-1deg);
            }
          }

          @keyframes pulseGlow {
            0%, 100% {
              box-shadow: 0 0 0 0 rgba(14, 165, 233, 0.3);
            }

            50% {
              box-shadow: 0 0 0 15px rgba(14, 165, 233, 0);
            }
          }

          .home-action-button {
            transition: all 0.25s ease;
          }

          .home-action-button:hover {
            transform: translateY(-3px);
          }

          .home-primary-button:hover {
            box-shadow: 0 20px 40px rgba(14, 165, 233, 0.4) !important;
          }

          .home-secondary-button:hover {
            background: #e0f2fe !important;
          }

          .home-category-card {
            transition: all 0.3s ease;
          }

          .home-category-card:hover {
            transform: translateY(-10px);
            border-color: rgba(14, 165, 233, 0.45) !important;
            box-shadow: 0 25px 55px rgba(15, 23, 42, 0.14) !important;
          }

          .home-category-card:hover .category-icon {
            transform: rotate(-7deg) scale(1.08);
          }

          .category-icon {
            transition: all 0.3s ease;
          }

          .home-feature-card {
            transition: all 0.3s ease;
          }

          .home-feature-card:hover {
            transform: translateY(-7px);
            border-color: rgba(14, 165, 233, 0.4) !important;
          }

          @media (max-width: 1050px) {
            .home-hero-grid {
              grid-template-columns: 1fr !important;
            }

            .home-hero-visual {
              display: none !important;
            }

            .home-feature-layout {
              grid-template-columns: 1fr !important;
            }

            .home-category-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }

            .home-stats-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }

          @media (max-width: 700px) {
            .home-header {
              padding: 14px 18px !important;
            }

            .home-brand-description {
              display: none;
            }

            .home-brand-name {
              font-size: 19px !important;
            }

            .home-button-text {
              display: none;
            }

            .home-hero {
              padding: 75px 20px 85px !important;
            }

            .home-hero-title {
              font-size: 43px !important;
              letter-spacing: -1.4px !important;
            }

            .home-hero-description {
              font-size: 17px !important;
            }

            .home-hero-buttons {
              flex-direction: column !important;
              align-items: stretch !important;
            }

            .home-primary-button,
            .home-secondary-button {
              width: 100% !important;
            }

            .home-trust-row {
              flex-direction: column !important;
              gap: 12px !important;
            }

            .home-category-grid {
              grid-template-columns: 1fr !important;
            }

            .home-stats-grid {
              grid-template-columns: 1fr !important;
            }

            .home-section {
              padding: 70px 20px !important;
            }

            .home-section-title {
              font-size: 33px !important;
            }

            .home-footer {
              flex-direction: column !important;
              text-align: center;
              padding: 35px 20px !important;
            }
          }
        `}
      </style>

      {/* =================================================
          HEADER
      ================================================= */}

      <header
        className="home-header"
        style={styles.header}
      >
        <div
          style={styles.brand}
          onClick={() => navigate("/")}
        >
          <div style={styles.logoBox}>
            <FaCalendarAlt />
          </div>

          <div>
            <h1
              className="home-brand-name"
              style={styles.brandName}
            >
              {platformSettings.websiteName}
            </h1>

            <p
              className="home-brand-description"
              style={styles.brandDescription}
            >
              Event Easy And Complete Experience
            </p>
          </div>
        </div>

        <div style={styles.headerActions}>
          {isLoggedIn ? (
            <button
              type="button"
              className="home-action-button"
              style={styles.logoutButton}
              onClick={handleLogout}
            >
              <FaSignOutAlt />

              <span className="home-button-text">
                Logout
              </span>
            </button>
          ) : (
            <button
              type="button"
              className="home-action-button"
              style={styles.loginButton}
              onClick={handleLogin}
            >
              <FaSignInAlt />

              <span className="home-button-text">
                Login
              </span>
            </button>
          )}
        </div>
      </header>

      {/* =================================================
          HERO
      ================================================= */}

      <section
        className="home-hero"
        style={styles.hero}
      >
        <div style={styles.heroOverlay} />
        <div style={styles.heroGlowOne} />
        <div style={styles.heroGlowTwo} />

        <div
          className="home-hero-grid"
          style={styles.heroGrid}
        >
          <div style={styles.heroContent}>
            <div style={styles.heroBadge}>
              <span style={styles.badgeDot} />

              Plan • Book • Celebrate
            </div>

            <h2
              className="home-hero-title"
              style={styles.heroTitle}
            >
              Turn every celebration into a{" "}
              <span style={styles.highlightText}>
                beautiful memory.
              </span>
            </h2>

            <p
              className="home-hero-description"
              style={styles.heroDescription}
            >
              Discover trusted event professionals,
              compare services and manage your
              celebration from one complete platform.
            </p>

            <div
              className="home-hero-buttons"
              style={styles.heroButtons}
            >
              {isLoggedIn && isAdmin ? (
                <button
                  type="button"
                  className="home-action-button home-primary-button"
                  style={styles.primaryButton}
                  onClick={handleBookings}
                >
                  <FaClipboardList />

                  Bookings

                  <FaArrowRight />
                </button>
              ) : (
                <button
                  type="button"
                  className="home-action-button home-primary-button"
                  style={styles.primaryButton}
                  onClick={handleExploreServices}
                >
                  Explore Services

                  <FaArrowRight />
                </button>
              )}

              {!isLoggedIn && (
                <button
                  type="button"
                  className="home-action-button home-secondary-button"
                  style={styles.secondaryButton}
                  onClick={handleGetStarted}
                >
                  Get Started
                </button>
              )}
            </div>

            <div
              className="home-trust-row"
              style={styles.trustRow}
            >
              <div style={styles.trustItem}>
                <FaCheckCircle />
                Verified vendors
              </div>

              <div style={styles.trustItem}>
                <FaCheckCircle />
                Simple booking
              </div>

              <div style={styles.trustItem}>
                <FaCheckCircle />
                Easy management
              </div>
            </div>
          </div>

          <div
            className="home-hero-visual"
            style={styles.heroVisual}
          >
            <div style={styles.visualCard}>
              <div style={styles.visualHeader}>
                <div>
                  <p style={styles.visualLabel}>
                    EVENT ECE
                  </p>

                  <h3 style={styles.visualHeading}>
                    Everything you need for your
                    perfect event.
                  </h3>
                </div>

                <div style={styles.starBox}>
                  <FaStar />
                </div>
              </div>

              <div style={styles.visualImage}>
                <div style={styles.visualImageOverlay} />

                <div style={styles.bookingPreview}>
                  <div style={styles.bookingPreviewIcon}>
                    <FaCalendarAlt />
                  </div>

                  <div>
                    <strong style={styles.bookingPreviewTitle}>
                      Easy Event Booking
                    </strong>

                    <span style={styles.bookingPreviewText}>
                      Select, book and celebrate
                    </span>
                  </div>
                </div>
              </div>

              <div style={styles.visualFooter}>
                <div style={styles.avatarGroup}>
                  <span style={styles.avatar}>E</span>
                  <span style={styles.avatar}>V</span>
                  <span style={styles.avatar}>T</span>
                </div>

                <div>
                  <strong style={styles.trustedTitle}>
                    Trusted experience
                  </strong>

                  <p style={styles.trustedText}>
                    For every special occasion
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          STATISTICS
      ================================================= */}

      <section style={styles.statsWrapper}>
        <div
          className="home-stats-grid"
          style={styles.statsGrid}
        >
          <div style={styles.statCard}>
            <strong style={styles.statNumber}>
              4+
            </strong>

            <span style={styles.statText}>
              Service categories
            </span>
          </div>

          <div style={styles.statCard}>
            <strong style={styles.statNumber}>
              24/7
            </strong>

            <span style={styles.statText}>
              Platform availability
            </span>
          </div>

          <div style={styles.statCard}>
            <strong style={styles.statNumber}>
              100%
            </strong>

            <span style={styles.statText}>
              Easy management
            </span>
          </div>

          <div style={styles.statCard}>
            <strong style={styles.statNumber}>
              One
            </strong>

            <span style={styles.statText}>
              Complete solution
            </span>
          </div>
        </div>
      </section>

      {/* =================================================
          SERVICES
      ================================================= */}

      <section
        className="home-section"
        style={styles.servicesSection}
      >
        <div style={styles.sectionHeading}>
          <div style={styles.sectionLabel}>
            OUR SERVICES
          </div>

          <h2
            className="home-section-title"
            style={styles.sectionTitle}
          >
            Everything for your perfect event
          </h2>

          <p style={styles.sectionDescription}>
            Discover essential services and organize
            your celebration without unnecessary
            complexity.
          </p>
        </div>

        <div
          className="home-category-grid"
          style={styles.categoryGrid}
        >
          {categories.map((category, index) => (
            <article
              key={category.title}
              className="home-category-card"
              style={styles.categoryCard}
            >
              <span style={styles.categoryNumber}>
                0{index + 1}
              </span>

              <div
                className="category-icon"
                style={styles.categoryIcon}
              >
                {category.icon}
              </div>

              <h3 style={styles.categoryTitle}>
                {category.title}
              </h3>

              <p style={styles.categoryDescription}>
                {category.description}
              </p>

              <button
                type="button"
                style={styles.serviceLink}
                onClick={
                  isAdmin
                    ? handleBookings
                    : handleExploreServices
                }
              >
                {isAdmin
                  ? "View bookings"
                  : "View services"}

                <FaArrowRight />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* =================================================
          FEATURES
      ================================================= */}

      <section
        className="home-section"
        style={styles.featuresSection}
      >
        <div
          className="home-feature-layout"
          style={styles.featureLayout}
        >
          <div>
            <div
              style={{
                ...styles.sectionLabel,
                margin: "0 0 15px",
              }}
            >
              WHY EVENT ECE
            </div>

            <h2
              className="home-section-title"
              style={styles.featureHeading}
            >
              Planning should feel exciting, not
              stressful.
            </h2>

            <p style={styles.featureDescription}>
              Event ECE connects customers, vendors
              and administrators through one clear
              booking and management system.
            </p>

            <div style={styles.checklist}>
              <div style={styles.checklistItem}>
                <FaCheckCircle />
                Browse event services easily
              </div>

              <div style={styles.checklistItem}>
                <FaCheckCircle />
                Track the complete booking process
              </div>

              <div style={styles.checklistItem}>
                <FaCheckCircle />
                Manage everything from one dashboard
              </div>
            </div>
          </div>

          <div style={styles.featureCards}>
            {features.map((feature) => (
              <article
                key={feature.title}
                className="home-feature-card"
                style={styles.featureCard}
              >
                <div style={styles.featureIcon}>
                  {feature.icon}
                </div>

                <div>
                  <h3 style={styles.featureTitle}>
                    {feature.title}
                  </h3>

                  <p style={styles.featureText}>
                    {feature.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================
          CTA
      ================================================= */}

      <section
        className="home-section"
        style={styles.ctaSection}
      >
        <div style={styles.ctaBox}>
          <div style={styles.ctaGlowOne} />
          <div style={styles.ctaGlowTwo} />

          <div style={styles.ctaContent}>
            <div style={styles.ctaLabel}>
              YOUR EVENT STARTS HERE
            </div>

            <h2 style={styles.ctaTitle}>
              Let&apos;s create something memorable.
            </h2>

            <p style={styles.ctaText}>
              Explore services, connect with trusted
              vendors and manage your event with
              Event ECE.
            </p>

            {isLoggedIn && isAdmin ? (
              <button
                type="button"
                className="home-action-button"
                style={styles.ctaButton}
                onClick={handleBookings}
              >
                View Bookings
                <FaArrowRight />
              </button>
            ) : (
              <button
                type="button"
                className="home-action-button"
                style={styles.ctaButton}
                onClick={handleExploreServices}
              >
                Explore Services
                <FaArrowRight />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* =================================================
          FOOTER
      ================================================= */}

      <footer
        className="home-footer"
        style={styles.footer}
      >
        <div style={styles.footerBrand}>
          <div style={styles.footerLogo}>
            <FaCalendarAlt />
          </div>

          <div>
            <strong style={styles.footerName}>
              {platformSettings.websiteName}
            </strong>

            <p style={styles.footerTagline}>
              Plan. Book. Celebrate.
            </p>
          </div>
        </div>

        <p style={styles.copyright}>
          © {new Date().getFullYear()}{" "}
          {platformSettings.websiteName}. All rights
          reserved.
        </p>
      </footer>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    overflowX: "hidden",
    background: "#f8fafc",
    color: "#0f172a",
    fontFamily:
      "'Inter', 'Segoe UI', Arial, sans-serif",
  },

  header: {
    position: "sticky",
    top: 0,
    zIndex: 100,
    minHeight: "84px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 60px",
    borderBottom: "1px solid rgba(226,232,240,0.9)",
    background: "rgba(255,255,255,0.92)",
    backdropFilter: "blur(18px)",
  },

  brand: {
    display: "flex",
    alignItems: "center",
    gap: "13px",
    cursor: "pointer",
  },

  logoBox: {
    width: "48px",
    height: "48px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: "15px",
    background:
      "linear-gradient(135deg, #0284c7, #38bdf8)",
    color: "#ffffff",
    fontSize: "21px",
    boxShadow:
      "0 10px 25px rgba(14,165,233,0.3)",
  },

  brandName: {
    margin: 0,
    color: "#0f172a",
    fontSize: "23px",
    fontWeight: "900",
    letterSpacing: "-0.5px",
  },

  brandDescription: {
    margin: "4px 0 0",
    color: "#64748b",
    fontSize: "11px",
  },

  headerActions: {
    display: "flex",
    alignItems: "center",
  },

  loginButton: {
    display: "flex",
    alignItems: "center",
    gap: "9px",
    padding: "12px 19px",
    border: "none",
    borderRadius: "12px",
    background:
      "linear-gradient(135deg, #0284c7, #0ea5e9)",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: "800",
    cursor: "pointer",
  },

  logoutButton: {
    display: "flex",
    alignItems: "center",
    gap: "9px",
    padding: "12px 19px",
    border: "none",
    borderRadius: "12px",
    background:
      "linear-gradient(135deg, #ef4444, #f97316)",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: "800",
    cursor: "pointer",
    boxShadow:
      "0 10px 25px rgba(239,68,68,0.25)",
  },

  hero: {
    position: "relative",
    minHeight: "calc(100vh - 84px)",
    display: "flex",
    alignItems: "center",
    padding: "90px 60px 120px",
    overflow: "hidden",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1900&q=85')",
    backgroundPosition: "center",
    backgroundSize: "cover",
  },

  heroOverlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(90deg, rgba(2,6,23,0.97), rgba(15,23,42,0.9) 52%, rgba(15,23,42,0.65))",
  },

  heroGlowOne: {
    position: "absolute",
    top: "-150px",
    left: "-100px",
    width: "430px",
    height: "430px",
    borderRadius: "50%",
    background: "rgba(14,165,233,0.2)",
    filter: "blur(85px)",
  },

  heroGlowTwo: {
    position: "absolute",
    right: "-120px",
    bottom: "-180px",
    width: "480px",
    height: "480px",
    borderRadius: "50%",
    background: "rgba(124,58,237,0.2)",
    filter: "blur(90px)",
  },

  heroGrid: {
    position: "relative",
    zIndex: 2,
    width: "100%",
    maxWidth: "1380px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "1.15fr 0.85fr",
    alignItems: "center",
    gap: "75px",
  },

  heroContent: {
    animation: "fadeUp 0.8s ease",
  },

  heroBadge: {
    width: "fit-content",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 17px",
    marginBottom: "25px",
    border: "1px solid rgba(255,255,255,0.22)",
    borderRadius: "999px",
    background: "rgba(255,255,255,0.09)",
    color: "#e0f2fe",
    fontSize: "13px",
    fontWeight: "700",
    backdropFilter: "blur(12px)",
  },

  badgeDot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: "#38bdf8",
    boxShadow: "0 0 14px #38bdf8",
  },

  heroTitle: {
    maxWidth: "780px",
    margin: 0,
    color: "#ffffff",
    fontSize: "65px",
    lineHeight: 1.06,
    fontWeight: "900",
    letterSpacing: "-2.4px",
  },

  highlightText: {
    background:
      "linear-gradient(90deg, #38bdf8, #a5f3fc)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  heroDescription: {
    maxWidth: "690px",
    margin: "25px 0 32px",
    color: "#cbd5e1",
    fontSize: "20px",
    lineHeight: 1.7,
  },

  heroButtons: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
  },

  primaryButton: {
    minHeight: "58px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "11px",
    padding: "14px 25px",
    border: "none",
    borderRadius: "14px",
    background:
      "linear-gradient(135deg, #0284c7, #38bdf8)",
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: "800",
    cursor: "pointer",
    animation: "pulseGlow 3s infinite",
  },

  secondaryButton: {
    minHeight: "58px",
    padding: "14px 27px",
    border: "1px solid rgba(255,255,255,0.5)",
    borderRadius: "14px",
    background: "#ffffff",
    color: "#0f172a",
    fontSize: "15px",
    fontWeight: "800",
    cursor: "pointer",
  },

  trustRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    marginTop: "31px",
  },

  trustItem: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color: "#cbd5e1",
    fontSize: "13px",
    fontWeight: "600",
  },

  heroVisual: {
    display: "flex",
    justifyContent: "center",
  },

  visualCard: {
    width: "100%",
    maxWidth: "440px",
    padding: "20px",
    border: "1px solid rgba(255,255,255,0.17)",
    borderRadius: "28px",
    background: "rgba(255,255,255,0.1)",
    backdropFilter: "blur(18px)",
    boxShadow:
      "0 30px 70px rgba(2,6,23,0.42)",
    animation: "floatCard 7s ease-in-out infinite",
  },

  visualHeader: {
    display: "flex",
    justifyContent: "space-between",
    gap: "20px",
    padding: "8px 7px 18px",
  },

  visualLabel: {
    margin: "0 0 8px",
    color: "#7dd3fc",
    fontSize: "11px",
    fontWeight: "900",
    letterSpacing: "1.4px",
  },

  visualHeading: {
    maxWidth: "290px",
    margin: 0,
    color: "#ffffff",
    fontSize: "22px",
    lineHeight: 1.4,
  },

  starBox: {
    flexShrink: 0,
    width: "44px",
    height: "44px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: "14px",
    background: "rgba(250,204,21,0.15)",
    color: "#fde047",
  },

  visualImage: {
    position: "relative",
    minHeight: "280px",
    overflow: "hidden",
    borderRadius: "20px",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=85')",
    backgroundPosition: "center",
    backgroundSize: "cover",
  },

  visualImageOverlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(180deg, transparent 30%, rgba(2,6,23,0.78))",
  },

  bookingPreview: {
    position: "absolute",
    left: "16px",
    right: "16px",
    bottom: "16px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "13px",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "15px",
    background: "rgba(15,23,42,0.72)",
    backdropFilter: "blur(10px)",
  },

  bookingPreviewIcon: {
    flexShrink: 0,
    width: "42px",
    height: "42px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "12px",
    background: "#0ea5e9",
    color: "#ffffff",
  },

  bookingPreviewTitle: {
    display: "block",
    color: "#ffffff",
    fontSize: "14px",
  },

  bookingPreviewText: {
    display: "block",
    marginTop: "3px",
    color: "#cbd5e1",
    fontSize: "11px",
  },

  visualFooter: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    padding: "18px 7px 4px",
  },

  avatarGroup: {
    display: "flex",
    paddingLeft: "7px",
  },

  avatar: {
    width: "35px",
    height: "35px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: "-7px",
    border: "2px solid #1e293b",
    borderRadius: "50%",
    background:
      "linear-gradient(135deg, #38bdf8, #7c3aed)",
    color: "#ffffff",
    fontSize: "11px",
    fontWeight: "900",
  },

  trustedTitle: {
    color: "#ffffff",
    fontSize: "13px",
  },

  trustedText: {
    margin: "3px 0 0",
    color: "#94a3b8",
    fontSize: "11px",
  },

  statsWrapper: {
    position: "relative",
    zIndex: 5,
    maxWidth: "1180px",
    margin: "-46px auto 0",
    padding: "0 20px",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    border: "1px solid #e2e8f0",
    borderRadius: "22px",
    background: "#ffffff",
    overflow: "hidden",
    boxShadow:
      "0 22px 55px rgba(15,23,42,0.11)",
  },

  statCard: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "7px",
    padding: "28px 18px",
    borderRight: "1px solid #e2e8f0",
    textAlign: "center",
  },

  statNumber: {
    color: "#0284c7",
    fontSize: "28px",
    fontWeight: "900",
  },

  statText: {
    color: "#64748b",
    fontSize: "13px",
    fontWeight: "600",
  },

  servicesSection: {
    maxWidth: "1280px",
    margin: "0 auto",
    padding: "105px 45px 90px",
  },

  sectionHeading: {
    maxWidth: "730px",
    margin: "0 auto 48px",
    textAlign: "center",
  },

  sectionLabel: {
    width: "fit-content",
    margin: "0 auto 14px",
    padding: "7px 13px",
    borderRadius: "999px",
    background: "#e0f2fe",
    color: "#0369a1",
    fontSize: "11px",
    fontWeight: "900",
    letterSpacing: "1.4px",
  },

  sectionTitle: {
    margin: 0,
    color: "#0f172a",
    fontSize: "43px",
    lineHeight: 1.2,
    fontWeight: "900",
    letterSpacing: "-1.3px",
  },

  sectionDescription: {
    margin: "17px 0 0",
    color: "#64748b",
    fontSize: "17px",
    lineHeight: 1.7,
  },

  categoryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "20px",
  },

  categoryCard: {
    position: "relative",
    minHeight: "315px",
    display: "flex",
    flexDirection: "column",
    padding: "28px",
    overflow: "hidden",
    border: "1px solid #e2e8f0",
    borderRadius: "22px",
    background: "#ffffff",
    boxShadow:
      "0 12px 34px rgba(15,23,42,0.06)",
  },

  categoryNumber: {
    position: "absolute",
    top: "10px",
    right: "18px",
    color: "#f1f5f9",
    fontSize: "62px",
    lineHeight: 1,
    fontWeight: "900",
  },

  categoryIcon: {
    position: "relative",
    zIndex: 1,
    width: "56px",
    height: "56px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: "24px",
    borderRadius: "18px",
    background:
      "linear-gradient(135deg, #e0f2fe, #bae6fd)",
    color: "#0284c7",
    fontSize: "23px",
  },

  categoryTitle: {
    position: "relative",
    zIndex: 1,
    margin: 0,
    color: "#0f172a",
    fontSize: "21px",
    fontWeight: "900",
  },

  categoryDescription: {
    position: "relative",
    zIndex: 1,
    flex: 1,
    margin: "13px 0 23px",
    color: "#64748b",
    fontSize: "14px",
    lineHeight: 1.7,
  },

  serviceLink: {
    width: "fit-content",
    display: "flex",
    alignItems: "center",
    gap: "9px",
    padding: 0,
    border: "none",
    background: "transparent",
    color: "#0284c7",
    fontSize: "13px",
    fontWeight: "800",
    cursor: "pointer",
  },

  featuresSection: {
    padding: "90px 45px",
    background:
      "linear-gradient(135deg, #f0f9ff, #f8fafc)",
  },

  featureLayout: {
    maxWidth: "1230px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "0.9fr 1.1fr",
    alignItems: "center",
    gap: "75px",
  },

  featureHeading: {
    margin: 0,
    color: "#0f172a",
    fontSize: "43px",
    lineHeight: 1.2,
    fontWeight: "900",
    letterSpacing: "-1.3px",
  },

  featureDescription: {
    margin: "20px 0",
    color: "#64748b",
    fontSize: "16px",
    lineHeight: 1.8,
  },

  checklist: {
    display: "flex",
    flexDirection: "column",
    gap: "13px",
    marginTop: "26px",
  },

  checklistItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: "#334155",
    fontSize: "14px",
    fontWeight: "700",
  },

  featureCards: {
    display: "grid",
    gap: "16px",
  },

  featureCard: {
    display: "flex",
    alignItems: "flex-start",
    gap: "18px",
    padding: "23px",
    border: "1px solid #e2e8f0",
    borderRadius: "19px",
    background: "rgba(255,255,255,0.9)",
    boxShadow:
      "0 10px 28px rgba(15,23,42,0.05)",
  },

  featureIcon: {
    flexShrink: 0,
    width: "52px",
    height: "52px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: "16px",
    background:
      "linear-gradient(135deg, #0284c7, #38bdf8)",
    color: "#ffffff",
    fontSize: "20px",
  },

  featureTitle: {
    margin: "2px 0 8px",
    color: "#0f172a",
    fontSize: "18px",
    fontWeight: "900",
  },

  featureText: {
    margin: 0,
    color: "#64748b",
    fontSize: "14px",
    lineHeight: 1.7,
  },

  ctaSection: {
    maxWidth: "1270px",
    margin: "0 auto",
    padding: "85px 45px",
  },

  ctaBox: {
    position: "relative",
    overflow: "hidden",
    padding: "70px 40px",
    borderRadius: "30px",
    background:
      "linear-gradient(135deg, #082f49, #0f172a 55%, #312e81)",
    textAlign: "center",
    boxShadow:
      "0 30px 70px rgba(15,23,42,0.18)",
  },

  ctaGlowOne: {
    position: "absolute",
    top: "-120px",
    left: "-80px",
    width: "300px",
    height: "300px",
    borderRadius: "50%",
    background: "rgba(56,189,248,0.24)",
    filter: "blur(70px)",
  },

  ctaGlowTwo: {
    position: "absolute",
    right: "-100px",
    bottom: "-140px",
    width: "330px",
    height: "330px",
    borderRadius: "50%",
    background: "rgba(124,58,237,0.27)",
    filter: "blur(75px)",
  },

  ctaContent: {
    position: "relative",
    zIndex: 2,
    maxWidth: "760px",
    margin: "0 auto",
  },

  ctaLabel: {
    width: "fit-content",
    margin: "0 auto 17px",
    padding: "8px 14px",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "999px",
    background: "rgba(255,255,255,0.08)",
    color: "#bae6fd",
    fontSize: "11px",
    fontWeight: "900",
    letterSpacing: "1.4px",
  },

  ctaTitle: {
    margin: 0,
    color: "#ffffff",
    fontSize: "46px",
    lineHeight: 1.2,
    fontWeight: "900",
    letterSpacing: "-1.5px",
  },

  ctaText: {
    margin: "18px auto 28px",
    color: "#cbd5e1",
    fontSize: "16px",
    lineHeight: 1.7,
  },

  ctaButton: {
    minHeight: "55px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    padding: "14px 25px",
    border: "none",
    borderRadius: "14px",
    background: "#ffffff",
    color: "#0f172a",
    fontSize: "14px",
    fontWeight: "900",
    cursor: "pointer",
  },

  footer: {
    minHeight: "120px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "25px",
    padding: "30px 60px",
    borderTop: "1px solid #e2e8f0",
    background: "#ffffff",
  },

  footerBrand: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  footerLogo: {
    width: "42px",
    height: "42px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: "13px",
    background: "#0ea5e9",
    color: "#ffffff",
  },

  footerName: {
    color: "#0f172a",
    fontSize: "16px",
  },

  footerTagline: {
    margin: "3px 0 0",
    color: "#94a3b8",
    fontSize: "12px",
  },

  copyright: {
    margin: 0,
    color: "#64748b",
    fontSize: "12px",
  },
};