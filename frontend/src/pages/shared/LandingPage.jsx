import { Link } from "react-router-dom";
import styles from "./LandingPage.module.css";
import Navigation from "../../components/layout/Navigation";

const LandingPage = () => {
  return (
    <div className={styles.landingPage}>
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <header className={styles.heroSection}>
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <span>🚀</span>
            <span>Advanced Healthcare Technology</span>
          </div>
          <h1 className={styles.heroTitle}>
            Advanced ICU Management System
          </h1>
          <p className={styles.heroSubtitle}>
            Streamline critical care operations with real-time monitoring, comprehensive patient management, and intelligent analytics for better healthcare outcomes.
          </p>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>99.9%</span>
              <span className={styles.statLabel}>Uptime</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>24/7</span>
              <span className={styles.statLabel}>Monitoring</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>1000+</span>
              <span className={styles.statLabel}>Patients</span>
            </div>
          </div>
          <div className={styles.heroCTA}>
            <Link to="/register" className={styles.ctaButton}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M5 12h14"/>
              </svg>
              Get Started Free
            </Link>
            <Link to="/login" className={styles.secondaryCTA}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
                <polyline points="10,17 15,12 10,7"/>
                <line x1="15" y1="12" x2="3" y2="12"/>
              </svg>
              Sign In
            </Link>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.floatingCard}>
            <div className={styles.cardHeader}>
              <div className={styles.cardDot}></div>
              <div className={styles.cardDot}></div>
              <div className={styles.cardDot}></div>
            </div>
            <div className={styles.cardContent}>
              <div className={styles.metric}>
                <span className={styles.metricValue}>98.5</span>
                <span className={styles.metricUnit}>%</span>
                <span className={styles.metricLabel}>Oxygen</span>
              </div>
              <div className={styles.metric}>
                <span className={styles.metricValue}>72</span>
                <span className={styles.metricUnit}>bpm</span>
                <span className={styles.metricLabel}>Heart Rate</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className={styles.featuresSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Why Choose Our ICU System?</h2>
          <p className={styles.sectionSubtitle}>
            Experience the future of critical care management with our comprehensive suite of features
          </p>
        </div>
        <div className={styles.featuresContainer}>
          <div className={styles.feature}>
            <div className={styles.featureIconWrapper}>
              <svg
                className={styles.featureIcon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
              </svg>
            </div>
            <h3>Real-time Monitoring</h3>
            <p>Advanced patient monitoring with instant alerts and critical care analytics for proactive healthcare management.</p>
            <div className={styles.featureBenefits}>
              <span>• Instant Alerts</span>
              <span>• Live Analytics</span>
              <span>• Predictive Care</span>
            </div>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIconWrapper}>
              <svg
                className={styles.featureIcon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <h3>Patient Management</h3>
            <p>Comprehensive patient data management with medical history tracking and treatment coordination.</p>
            <div className={styles.featureBenefits}>
              <span>• Complete Records</span>
              <span>• History Tracking</span>
              <span>• Treatment Plans</span>
            </div>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIconWrapper}>
              <svg
                className={styles.featureIcon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            <h3>Smart Analytics</h3>
            <p>Intelligent reporting and performance insights to optimize ICU operations and patient care quality.</p>
            <div className={styles.featureBenefits}>
              <span>• AI Insights</span>
              <span>• Performance Metrics</span>
              <span>• Predictive Analytics</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.statsSection}>
        <div className={styles.statsContainer}>
          <div className={styles.statItem}>
            <div className={styles.statIcon}>🏥</div>
            <div className={styles.statContent}>
              <h3>500+</h3>
              <p>Hospitals Trust Us</p>
            </div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statIcon}>👥</div>
            <div className={styles.statContent}>
              <h3>10,000+</h3>
              <p>Healthcare Professionals</p>
            </div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statIcon}>💙</div>
            <div className={styles.statContent}>
              <h3>50,000+</h3>
              <p>Lives Improved</p>
            </div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statIcon}>⚡</div>
            <div className={styles.statContent}>
              <h3>99.9%</h3>
              <p>System Reliability</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContainer}>
          <h2>Ready to Transform Your ICU Operations?</h2>
          <p>Join thousands of healthcare professionals who trust our system for critical care management.</p>
          <div className={styles.ctaButtons}>
            <Link to="/register" className={styles.primaryCTA}>
              Start Free Trial
            </Link>
            <Link to="/demo" className={styles.secondaryCTA}>
              Watch Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerMain}>
            <div className={styles.footerBrand}>
              <h3>ICU Management System</h3>
              <p>Advanced healthcare technology for critical care excellence.</p>
            </div>
            <div className={styles.footerLinks}>
              <div className={styles.footerColumn}>
                <h4>Product</h4>
                <Link to="/features">Features</Link>
                <Link to="/pricing">Pricing</Link>
                <Link to="/demo">Demo</Link>
              </div>
              <div className={styles.footerColumn}>
                <h4>Support</h4>
                <Link to="/help">Help Center</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/docs">Documentation</Link>
              </div>
              <div className={styles.footerColumn}>
                <h4>Company</h4>
                <Link to="/about">About</Link>
                <Link to="/careers">Careers</Link>
                <Link to="/press">Press</Link>
              </div>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>&copy; 2024 ICU Management System. All rights reserved.</p>
            <div className={styles.footerLegal}>
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Service</Link>
              <Link to="/cookies">Cookies</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage; 