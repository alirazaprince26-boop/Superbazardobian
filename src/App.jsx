import React, { useMemo, useState } from 'react';
import {
  ShoppingCart, HardHat, Store, House, Stethoscope, Scissors, Wrench,
  Zap, Car, Utensils, Dumbbell, Sparkles, Search, Bell, UserCircle,
  MapPin, ChevronDown, ChevronRight, Plus, MessageCircle, Heart, Star,
  SlidersHorizontal, ArrowLeft, Phone, ShieldCheck, Crown, Bot,
  Home, LayoutGrid, User, BriefcaseBusiness, Menu, X,
  Building2, Truck, Laptop, Shirt, Sofa, Bike, BadgeCheck
} from 'lucide-react';

import {
  signInWithPopup,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail
} from 'firebase/auth';

import {
  auth,
  googleProvider,
  isFirebaseConfigured
} from './firebase.js';

const areas = [
  'Dobian', 'Swabi', 'Yar Hussain', 'Shwa Adda', 'Bazrgi',
  'Sara China', 'Haryan', 'Nazar', 'Ismaila', 'Turlandi',
  'Other Areas'
];

const categories = [
  ['Electronics', Laptop],
  ['Fashion', Shirt],
  ['Home & Living', Sofa],
  ['Beauty & Health', Sparkles],
  ['Sports', Dumbbell],
  ['Toys & Games', Star],
  ['Agriculture', Store],
  ['Vehicles', Bike],
  ['Jobs', BriefcaseBusiness]
];

const products = [
  {
    id: 1,
    title: 'Android Smartphone',
    price: 'Rs. 45,000',
    area: 'Dobian',
    tag: 'Electronics',
    emoji: '📱',
    condition: 'Used - good'
  },
  {
    id: 2,
    title: 'Family House for Sale',
    price: 'Rs. 1.2 Crore',
    area: 'Yar Hussain',
    tag: 'Property',
    emoji: '🏡',
    condition: '3 bed · 2 bath'
  },
  {
    id: 3,
    title: 'Ladies Suit',
    price: 'Rs. 2,500',
    area: 'Swabi',
    tag: 'Fashion',
    emoji: '👗',
    condition: 'New'
  }
];

const serviceItems = [
  {
    title: 'General Physician',
    detail: 'Clinic appointment',
    price: 'From Rs. 500',
    icon: Stethoscope,
    area: 'Swabi'
  },
  {
    title: 'Hair Salon',
    detail: 'Cut, styling & care',
    price: 'From Rs. 300',
    icon: Scissors,
    area: 'Dobian'
  },
  {
    title: 'Plumber',
    detail: 'Home repair service',
    price: 'From Rs. 400',
    icon: Wrench,
    area: 'Yar Hussain'
  },
  {
    title: 'Electrician',
    detail: 'Wiring & repairs',
    price: 'From Rs. 350',
    icon: Zap,
    area: 'Shwa Adda'
  },
  {
    title: 'Car Rental',
    detail: 'Local transport',
    price: 'Contact for rate',
    icon: Car,
    area: 'Swabi'
  },
  {
    title: 'Restaurant',
    detail: 'Food & catering',
    price: 'View menu',
    icon: Utensils,
    area: 'Dobian'
  }
];

function Logo({ light = false }) {
  return (
    <div className={`brand ${light ? 'brand-light' : ''}`}>
      <span className="brand-mark">
        <ShoppingCart size={24} strokeWidth={2.8} />
      </span>
      <span>
        <b>SUPER BAZAR</b>
        <strong>DOBAIN</strong>
      </span>
    </div>
  );
}

function AuthScreen({ onDone }) {
  const [phone, setPhone] = useState('+92');
  const [otp, setOtp] = useState('');
  const [confirmation, setConfirmation] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [recaptcha, setRecaptcha] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function emailLogin() {
    if (!email.trim() || !password) {
      setMessage('Please enter email and password.');
      return;
    }

    try {
      setBusy(true);
      const result = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );
      onDone(result.user);
    } catch (e) {
      setMessage(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function emailSignup() {
    if (!email.trim() || password.length < 6) {
      setMessage('Enter email and a password of at least 6 characters.');
      return;
    }

    try {
      setBusy(true);
      const result = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );
      onDone(result.user);
    } catch (e) {
      setMessage(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function resetPassword() {
    if (!email.trim()) {
      setMessage('Enter your email address first.');
      return;
    }

    try {
      setBusy(true);
      await sendPasswordResetEmail(auth, email.trim());
      setMessage('Password reset email sent.');
    } catch (e) {
      setMessage(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function googleLogin() {
    if (!isFirebaseConfigured) {
      setMessage('Firebase setup is required.');
      return;
    }

    try {
      setBusy(true);
      const result = await signInWithPopup(auth, googleProvider);
      onDone(result.user);
    } catch (e) {
      setMessage(e.message || 'Google sign-in failed.');
    } finally {
      setBusy(false);
    }
  }

  async function sendOtp() {
    if (!isFirebaseConfigured) {
      setMessage('Firebase setup is required.');
      return;
    }

    try {
      setBusy(true);

      let verifier = recaptcha;

      if (!verifier) {
        verifier = new RecaptchaVerifier(
          auth,
          'recaptcha-container',
          { size: 'invisible' }
        );
        setRecaptcha(verifier);
      }

      const result = await signInWithPhoneNumber(
        auth,
        phone,
        verifier
      );

      setConfirmation(result);
      setMessage('OTP sent. Enter the code received by SMS.');
    } catch (e) {
      setMessage(e.message || 'Could not send OTP.');
    } finally {
      setBusy(false);
    }
  }

  async function verifyOtp() {
    if (!confirmation || !otp.trim()) {
      setMessage('Please enter the OTP code.');
      return;
    }

    try {
      setBusy(true);
      const result = await confirmation.confirm(otp);
      onDone(result.user);
    } catch (e) {
      setMessage('OTP verification failed. Check the code and try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-top">
        <Logo light />
        <div className="auth-decoration">
          LOCAL • TRUSTED • NEAR YOU
        </div>
      </div>

      <section className="auth-card">
        <div className="logo-round">
          <ShoppingCart size={30} />
        </div>

        <h1>
          Welcome to <span>Super Bazar</span>
        </h1>

        <p className="muted">
          Sign in to discover local shops, services and opportunities.
        </p>

        <label className="field-label">Mobile number</label>

        <div className="phone-field">
          <span>🇵🇰 +92</span>
          <input
            value={phone.replace('+92', '')}
            onChange={e =>
              setPhone('+92' + e.target.value.replace(/\D/g, ''))
            }
            placeholder="3XX XXXXXXX"
            inputMode="tel"
          />
        </div>

        {!confirmation ? (
          <button
            className="primary-btn full"
            onClick={sendOtp}
            disabled={busy}
          >
            <Phone size={18} />
            Continue with Mobile OTP
          </button>
        ) : (
          <>
            <label className="field-label">
              SMS verification code
            </label>

            <input
              className="plain-input"
              value={otp}
              onChange={e => setOtp(e.target.value)}
              placeholder="Enter 6-digit OTP"
              inputMode="numeric"
            />

            <button
              className="primary-btn full"
              onClick={verifyOtp}
              disabled={busy}
            >
              Verify OTP
            </button>
          </>
        )}

        <div className="or">
          <span />
          OR
          <span />
        </div>

        <div className="email-login">
          <input
            type="email"
            placeholder="Enter Email Address"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          <button
            className="primary-btn full"
            onClick={emailLogin}
            disabled={busy}
          >
            Login with Email
          </button>

          <button
            className="primary-btn full"
            onClick={emailSignup}
            disabled={busy}
          >
            Create New Account
          </button>

          <button
            type="button"
            className="text-action"
            onClick={resetPassword}
            disabled={busy}
          >
            Forgot password?
          </button>
        </div>

        <button
          className="google-btn full"
          onClick={googleLogin}
          disabled={busy}
        >
          <b className="google-g">G</b>
          Continue with Google
        </button>

        <div id="recaptcha-container" />

        {message && <p className="notice">{message}</p>}

        <p className="tiny muted">
          By continuing, you agree to our Terms & Privacy Policy.
        </p>
      </section>

      <p className="auth-foot">
        Made for Swabi & nearby communities
      </p>
    </main>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [area, setArea] = useState('Dobian');
  const [page, setPage] = useState('Home');
  const [tab, setTab] = useState('Home');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [showLocation, setShowLocation] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [saved, setSaved] = useState([]);
  const [notice, setNotice] = useState('');
  const [listing, setListing] = useState({
    title: '',
    price: '',
    category: 'Products',
    description: ''
  });
  const [chatText, setChatText] = useState('');
  const [rideRequests, setRideRequests] = useState([]);
  const [rideForm, setRideForm] = useState({
    type: 'Car',
    pickup: '',
    dropoff: '',
    date: '',
    time: '',
    passengers: '1',
    note: ''
  });

  const filteredProducts = useMemo(
    () =>
      products.filter(
        p =>
          (filter === 'All' || p.tag === filter) &&
          (
            p.title.toLowerCase().includes(search.toLowerCase()) ||
            p.area.toLowerCase().includes(search.toLowerCase())
          )
      ),
    [filter, search]
  );

  if (!user) {
    return <AuthScreen onDone={setUser} />;
  }

  const toast = message => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 2600);
  };

  const go = nextPage => {
    setPage(nextPage);
    setTab(nextPage);
    window.scrollTo(0, 0);
  };

  function Header() {
    return (
      <header className="topbar">
        <div className="topbar-brand">
          <Logo />
        </div>

        <div className="top-actions">
          <button
            aria-label="Notifications"
            onClick={() => toast('You are all caught up.')}
          >
            <Bell size={20} />
          </button>

          <button onClick={() => go('Profile')}>
            <UserCircle size={22} />
          </button>
        </div>

        <button
          className="location-pill"
          onClick={() => setShowLocation(true)}
        >
          <MapPin size={15} />
          {area}, Swabi
          <ChevronDown size={15} />
        </button>
      </header>
    );
  }

  function BottomNav() {
    const items = [
      ['Home', Home],
      ['Categories', LayoutGrid],
      ['Post', Plus],
      ['Chat', MessageCircle],
      ['Profile', User]
    ];

    return (
      <nav className="bottom-nav">
        {items.map(([name, Icon]) => (
          <button
            key={name}
            className={`${tab === name ? 'active' : ''} ${
              name === 'Post' ? 'post-nav' : ''
            }`}
            onClick={() =>
              name === 'Post'
                ? setShowCreate(true)
                : go(name)
            }
          >
            <span>
              <Icon size={name === 'Post' ? 24 : 20} />
            </span>
            <small>{name}</small>
          </button>
        ))}
      </nav>
    );
  }

  function ProductCard({ p }) {
    const isSaved = saved.includes(p.id);

    return (
      <article className="product-card">
        <div className={`product-art art-${p.id}`}>
          {p.emoji}

          <button
            className="save-btn"
            onClick={() =>
              setSaved(current =>
                isSaved
                  ? current.filter(x => x !== p.id)
                  : [...current, p.id]
              )
            }
          >
            <Heart
              size={17}
              fill={isSaved ? '#c40024' : 'none'}
              color={isSaved ? '#c40024' : '#6d7785'}
            />
          </button>
        </div>

        <div className="product-info">
          <span className="chip">{p.tag}</span>
          <b>{p.title}</b>
          <strong>{p.price}</strong>
          <small>
            <MapPin size={12} />
            {p.area}
          </small>

          <button
            className="text-action"
            onClick={() =>
              toast('Seller contact and chat will be enabled after backend setup.')
            }
          >
            View details
            <ChevronRight size={14} />
          </button>
        </div>
      </article>
    );
  }

  function HomePage() {
    return (
      <>
        <Header />

        <main className="page-content">
          <div className="search-box">
            <Search size={19} />

            <input
              placeholder="Search products, services, shops..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            <button onClick={() => go('Categories')}>
              <SlidersHorizontal size={18} />
            </button>
          </div>

          <section className="hero-banner">
            <div>
              <span className="eyebrow">
                YOUR NEIGHBOURHOOD MARKETPLACE
              </span>

              <h1>
                Support Local.
                <br />
                <em>Buy Local.</em>
              </h1>

              <p>
                Discover trusted shops and services around {area}.
              </p>

              <button onClick={() => go('Categories')}>
                Explore now
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="hero-basket">🛍️</div>
          </section>

          <section className="quick-actions">
            <button
              className="quick-buy"
              onClick={() => go('Buy & Sell')}
            >
              <ShoppingCart />
              <b>BUY & SELL</b>
              <small>Products, shops & deals</small>
              <ChevronRight className="quick-arrow" />
            </button>

            <button
              className="quick-hire"
              onClick={() => go('Hire Worker')}
            >
              <HardHat />
              <b>HIRE WORKER</b>
              <small>Skilled & unskilled</small>
              <ChevronRight className="quick-arrow" />
            </button>
          </section>

          <button
            className="ride-home-card"
            onClick={() => go('Book Ride')}
          >
            <span className="ride-home-icon">
              <Car size={27} />
            </span>

            <span>
              <b>BOOK A RIDE</b>
              <small>Car, bike or car with driver</small>
            </span>

            <ChevronRight />
          </button>

          <section className="section-block">
            <div className="section-head">
              <h2>Explore local services</h2>
              <button onClick={() => go('Services')}>
                See all
                <ChevronRight size={14} />
              </button>
            </div>

            <div className="service-shortcuts">
              {[
                [Stethoscope, 'Doctors'],
                [Scissors, 'Salons'],
                [Wrench, 'Plumbers'],
                [Zap, 'Electricians'],
                [Car, 'Transport'],
                [Utensils, 'Food']
              ].map(([Icon, name]) => (
                <button
                  key={name}
                  onClick={() => go('Services')}
                >
                  <span>
                    <Icon size={21} />
                  </span>
                  <small>{name}</small>
                </button>
              ))}
            </div>
          </section>

          <section className="section-block">
            <div className="section-head">
              <h2>Shop by category</h2>
              <button onClick={() => go('Categories')}>
                View all
                <ChevronRight size={14} />
              </button>
            </div>

            <div className="category-grid">
              {categories.slice(0, 6).map(([name, Icon]) => (
                <button
                  key={name}
                  onClick={() => {
                    setFilter(name);
                    go('Buy & Sell');
                  }}
                >
                  <span>
                    <Icon size={22} />
                  </span>
                  <small>{name}</small>
                </button>
              ))}
            </div>
          </section>

          <section className="section-block">
            <div className="section-head">
              <h2>Recommended near you</h2>
              <button onClick={() => go('Buy & Sell')}>
                See all
                <ChevronRight size={14} />
              </button>
            </div>

            <div className="product-row">
              {filteredProducts.map(p => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          </section>

          <section
            className="feature-strip"
            onClick={() => go('Property')}
          >
            <div>
              <b>Find your next property</b>
              <p>Buy, rent or list a home, shop or plot.</p>
              <span>
                Explore property
                <ChevronRight size={14} />
              </span>
            </div>
            <House size={44} />
          </section>

          <section className="section-block">
            <div className="section-head">
              <h2>Local businesses</h2>
              <button onClick={() => go('Businesses')}>
                Discover
                <ChevronRight size={14} />
              </button>
            </div>

            <div className="business-card">
              <div className="business-icon">
                <Store />
              </div>

              <div>
                <b>Grow your business locally</b>
                <p>List your shop and reach customers nearby.</p>
              </div>

              <button onClick={() => setShowCreate(true)}>
                List business
              </button>
            </div>
          </section>
        </main>

        <BottomNav />
      </>
    );
  }

  function GenericPage({ title, subtitle, children }) {
    return (
      <>
        <header className="sub-header">
          <button onClick={() => go('Home')}>
            <ArrowLeft />
          </button>

          <div>
            <b>{title}</b>
            <small>{subtitle}</small>
          </div>

          <button onClick={() => toast('More options coming soon.')}>
            <Menu />
          </button>
        </header>

        <main className="page-content sub-content">
          {children}
        </main>

        <BottomNav />
      </>
    );
  }

  function ListingsPage() {
    const [localSearch, setLocalSearch] = useState('');

    return (
      <GenericPage
        title="Buy & Sell"
        subtitle={`Local listings · ${area}`}
      >
        <div className="search-box">
          <Search />
          <input
            placeholder="Search items..."
            value={localSearch}
            onChange={e => setLocalSearch(e.target.value)}
          />
        </div>

        <div className="filter-row">
          {['All', 'Electronics', 'Fashion', 'Property'].map(x => (
            <button
              className={filter === x ? 'selected' : ''}
              onClick={() => setFilter(x)}
              key={x}
            >
              {x}
            </button>
          ))}
        </div>

        <div className="listing-grid">
          {filteredProducts
            .filter(p =>
              p.title.toLowerCase().includes(localSearch.toLowerCase())
            )
            .map(p => (
              <ProductCard key={p.id} p={p} />
            ))}
        </div>

        <button
          className="primary-btn full"
          onClick={() => setShowCreate(true)}
        >
          <Plus />
          Post an item for sale
        </button>
      </GenericPage>
    );
  }

  function ServicesPage() {
    return (
      <GenericPage
        title="Services"
        subtitle="Book trusted local professionals"
      >
        <div className="filter-row">
          {['All', 'Doctors', 'Salons', 'Plumbers', 'Electricians'].map(x => (
            <button
              className={filter === x ? 'selected' : ''}
              onClick={() => setFilter(x)}
              key={x}
            >
              {x}
            </button>
          ))}
        </div>

        {serviceItems
          .filter(
            s =>
              filter === 'All' ||
              s.title.toLowerCase().includes(
                filter.slice(0, -1).toLowerCase()
              ) ||
              s.title.toLowerCase().includes(filter.toLowerCase())
          )
          .map(s => (
            <div className="service-card" key={s.title}>
              <div className="service-icon">
                <s.icon />
              </div>

              <div className="service-copy">
                <b>{s.title}</b>
                <small>{s.detail} · {s.area}</small>
                <strong>{s.price}</strong>
              </div>

              <button
                className="small-red"
                onClick={() =>
                  toast(`Booking request for ${s.title} — backend setup required.`)
                }
              >
                Book now
              </button>
            </div>
          ))}
      </GenericPage>
    );
  }

  function BookRidePage() {
    const rideTypes = [
      { name: 'Car', icon: Car, desc: 'Private car ride' },
      { name: 'Bike', icon: Bike, desc: 'Quick bike ride' },
      {
        name: 'Car with Driver',
        icon: Truck,
        desc: 'Book a car with driver'
      }
    ];

    function submitRide(e) {
      e.preventDefault();

      if (
        !rideForm.pickup.trim() ||
        !rideForm.dropoff.trim() ||
        !rideForm.date ||
        !rideForm.time
      ) {
        toast('Pickup, drop-off, date and time are required.');
        return;
      }

      const request = {
        ...rideForm,
        id: Date.now(),
        status: 'Pending'
      };

      setRideRequests(prev => [request, ...prev]);

      setRideForm({
        type: 'Car',
        pickup: '',
        dropoff: '',
        date: '',
        time: '',
        passengers: '1',
        note: ''
      });

      toast(
        'Ride request saved on this device. Live driver matching needs backend setup.'
      );
    }

    return (
      <GenericPage
        title="Book a Ride"
        subtitle="Arrange local transport in your area"
      >
        <div className="ride-intro">
          <div className="ride-intro-icon">
            <Car size={30} />
          </div>

          <div>
            <b>Your local ride, made simple</b>
            <p>Choose pickup and destination manually. GPS is not used.</p>
          </div>
        </div>

        <form className="ride-form" onSubmit={submitRide}>
          <label className="field-label">Choose ride type</label>

          <div className="ride-type-grid">
            {rideTypes.map(({ name, icon: Icon, desc }) => (
              <button
                type="button"
                key={name}
                className={`ride-type ${
                  rideForm.type === name ? 'chosen' : ''
                }`}
                onClick={() =>
                  setRideForm({ ...rideForm, type: name })
                }
              >
                <Icon size={25} />
                <b>{name}</b>
                <small>{desc}</small>
              </button>
            ))}
          </div>

          <label className="field-label">Pickup location</label>
          <input
            className="plain-input"
            placeholder="Enter pickup area / landmark"
            value={rideForm.pickup}
            onChange={e =>
              setRideForm({ ...rideForm, pickup: e.target.value })
            }
          />

          <label className="field-label">Drop-off location</label>
          <input
            className="plain-input"
            placeholder="Enter destination / landmark"
            value={rideForm.dropoff}
            onChange={e =>
              setRideForm({ ...rideForm, dropoff: e.target.value })
            }
          />

          <div className="ride-date-row">
            <div>
              <label className="field-label">Ride date</label>
              <input
                className="plain-input"
                type="date"
                value={rideForm.date}
                onChange={e =>
                  setRideForm({ ...rideForm, date: e.target.value })
                }
              />
            </div>

            <div>
              <label className="field-label">Pickup time</label>
              <input
                className="plain-input"
                type="time"
                value={rideForm.time}
                onChange={e =>
                  setRideForm({ ...rideForm, time: e.target.value })
                }
              />
            </div>
          </div>

          <label className="field-label">Passengers</label>
          <select
            className="plain-input"
            value={rideForm.passengers}
            onChange={e =>
              setRideForm({ ...rideForm, passengers: e.target.value })
            }
          >
            {['1', '2', '3', '4', '5', '6', '7'].map(n => (
              <option key={n} value={n}>
                {n} passenger{n === '1' ? '' : 's'}
              </option>
            ))}
          </select>

          <label className="field-label">
            Additional note (optional)
          </label>

          <textarea
            className="plain-input"
            rows="2"
            placeholder="Any luggage or pickup instructions?"
            value={rideForm.note}
            onChange={e =>
              setRideForm({ ...rideForm, note: e.target.value })
            }
          />

          <button className="primary-btn full" type="submit">
            <Car size={18} />
            Request a ride
          </button>
        </form>

        <div className="ride-driver-note">
          <ShieldCheck size={18} />
          <span>
            <b>Driver registration</b>
            <small>
              Drivers will be able to register and receive ride requests
              after the app backend is connected.
            </small>
          </span>
        </div>

        {rideRequests.length > 0 && (
          <section className="ride-history">
            <h3>Ride requests on this device</h3>

            {rideRequests.map(r => (
              <div className="ride-request" key={r.id}>
                <b>{r.type} · {r.status}</b>
                <small>{r.pickup} → {r.dropoff}</small>
                <small>
                  {r.date} at {r.time} · {r.passengers} passenger(s)
                </small>
              </div>
            ))}
          </section>
        )}
      </GenericPage>
    );
  }

  function PropertyPage() {
    const props = [
      {
        t: 'Family house for sale',
        p: 'Rs. 1.2 Crore',
        a: 'Dobian',
        e: '🏡'
      },
      {
        t: 'Shop for rent',
        p: 'Rs. 25,000 / month',
        a: 'Yar Hussain',
        e: '🏬'
      },
      {
        t: 'Residential plot',
        p: 'Rs. 2,500,000',
        a: 'Haryan',
        e: '🌳'
      }
    ];

    return (
      <GenericPage title="Property" subtitle="Buy · Rent · Sell">
        <div className="filter-row">
          {['Buy', 'Rent', 'Commercial', 'Plots'].map(x => (
            <button
              className={filter === x ? 'selected' : ''}
              onClick={() => setFilter(x)}
              key={x}
            >
              {x}
            </button>
          ))}
        </div>

        {props.map(p => (
          <div className="property-card" key={p.t}>
            <div className="property-art">{p.e}</div>

            <div>
              <b>{p.t}</b>
              <strong>{p.p}</strong>
              <small>
                <MapPin size={13} />
                {p.a}, Swabi
              </small>
            </div>

            <button
              onClick={() =>
                toast('Property owner contact will be available after backend setup.')
              }
            >
              <MessageCircle size={18} />
            </button>
          </div>
        ))}

        <button
          className="primary-btn full"
          onClick={() => setShowCreate(true)}
        >
          <Plus />
          List your property
        </button>
      </GenericPage>
    );
  }

  function CategoriesPage() {
    return (
      <GenericPage
        title="Categories"
        subtitle="Find what you need nearby"
      >
        <div className="category-grid large">
          {categories.map(([name, Icon]) => (
            <button
              key={name}
              onClick={() => {
                setFilter(name);
                go('Buy & Sell');
              }}
            >
              <span>
                <Icon size={25} />
              </span>
              <b>{name}</b>
            </button>
          ))}
        </div>

        <div className="category-grid large">
          {[
            [Stethoscope, 'Healthcare'],
            [Scissors, 'Salons & Spa'],
            [Wrench, 'Home Repair'],
            [Building2, 'Property'],
            [Truck, 'Logistics'],
            [HardHat, 'Workers']
          ].map(([Icon, name]) => (
            <button
              key={name}
              onClick={() =>
                go(
                  name === 'Property'
                    ? 'Property'
                    : name === 'Workers'
                    ? 'Hire Worker'
                    : 'Services'
                )
              }
            >
              <span>
                <Icon size={25} />
              </span>
              <b>{name}</b>
            </button>
          ))}
        </div>
      </GenericPage>
    );
  }

  function ChatPage() {
    return (
      <GenericPage
        title="Messages"
        subtitle="Talk directly with local people"
      >
        {[
          'Ahmed Khan · Buyer',
          'Ayesha Beauty Salon',
          'Electrician Services',
          'Bilal Property',
          'Zubair Ali · Seller'
        ].map((name, i) => (
          <button
            className="chat-row"
            key={name}
            onClick={() =>
              toast('Messaging will be connected to Firebase in the next integration step.')
            }
          >
            <span className="avatar">{name[0]}</span>

            <span>
              <b>{name}</b>
              <small>
                {[
                  'Is this item still available?',
                  'Your appointment request',
                  'Booking confirmed',
                  'Can you share more photos?',
                  'I am interested in this product.'
                ][i]}
              </small>
            </span>

            <small>Today</small>
          </button>
        ))}
      </GenericPage>
    );
  }

  function MembershipPage() {
    return (
      <GenericPage
        title="Membership"
        subtitle="Save more with local deals"
      >
        <div className="member-card gold">
          <span>✦ SUPER BAZAR DOBAIN</span>
          <h2>GOLD MEMBER</h2>
          <p>Local savings · 365 days</p>
          <Crown size={42} />
          <b>Coming soon</b>
        </div>

        <div className="benefits">
          <h3>Gold benefits</h3>

          {[
            'Discounts at participating local shops',
            'Featured business listing',
            'Priority customer support',
            'Exclusive offers & deals'
          ].map(x => (
            <p key={x}>
              <BadgeCheck size={17} />
              {x}
            </p>
          ))}
        </div>

        <div className="member-card platinum">
          <span>✦ SUPER BAZAR DOBAIN</span>
          <h2>PLATINUM MEMBER</h2>
          <p>Premium local benefits</p>
          <Crown size={42} />
          <b>Coming soon</b>
        </div>
      </GenericPage>
    );
  }

  function HirePage() {
    return (
      <GenericPage
        title="Hire Worker"
        subtitle="Find skilled people in your area"
      >
        {[
          'Electrician',
          'Plumber',
          'Carpenter',
          'Painter',
          'AC Technician',
          'Mason',
          'Cleaner',
          'Driver'
        ].map((name, i) => (
          <div className="service-card" key={name}>
            <div className="service-icon">
              <HardHat />
            </div>

            <div className="service-copy">
              <b>{name}</b>
              <small>
                {['Dobian', 'Swabi', 'Yar Hussain', 'Shwa Adda'][i % 4]}
                {' · Local worker'}
              </small>
              <strong>Contact for rate</strong>
            </div>

            <button
              className="small-red"
              onClick={() =>
                toast('Worker contact will be connected after backend setup.')
              }
            >
              Contact
            </button>
          </div>
        ))}

        <button
          className="primary-btn full"
          onClick={() => setShowCreate(true)}
        >
          <Plus />
          Register as a worker
        </button>
      </GenericPage>
    );
  }

  function ProfilePage() {
    return (
      <GenericPage
        title="My Account"
        subtitle="Manage your local marketplace profile"
      >
        <div className="profile-card">
          <div className="profile-avatar">
            <UserCircle size={40} />
          </div>

          <div>
            <b>
              {user.displayName ||
                user.phoneNumber ||
                user.email ||
                'Super Bazar User'}
            </b>

            <small>
              {user.email || user.phoneNumber || 'Signed in'}
            </small>
          </div>

          <BadgeCheck color="#14945a" />
        </div>

        {[
          'My listings',
          'My bookings',
          'Saved items',
          'Membership',
          'Help & support',
          'Admin panel'
        ].map(x => (
          <button
            className="profile-link"
            key={x}
            onClick={() =>
              x === 'Membership'
                ? go('Membership')
                : toast(`${x} will be available with account database integration.`)
            }
          >
            {x}
            <ChevronRight />
          </button>
        ))}

        <button
          className="outline-btn full"
          onClick={() => {
            setUser(null);
            setPage('Home');
          }}
        >
          Sign out
        </button>
      </GenericPage>
    );
  }

  function AssistantPage() {
    return (
      <GenericPage
        title="Super Bazar AI"
        subtitle="Your local shopping helper"
      >
        <div className="ai-welcome">
          <div className="ai-icon">
            <Bot size={30} />
          </div>

          <h2>How can I help you?</h2>
          <p>
            Ask me to find a shop, service or listing around {area}.
          </p>
        </div>

        {[
          'Find a plumber in Dobian',
          'Show houses for rent in Swabi',
          'Find a nearby salon',
          'How do I post an item?'
        ].map(x => (
          <button
            className="suggestion"
            key={x}
            onClick={() => setChatText(x)}
          >
            {x}
            <ChevronRight size={15} />
          </button>
        ))}

        <div className="chat-input">
          <input
            value={chatText}
            onChange={e => setChatText(e.target.value)}
            placeholder="Ask about local services..."
          />

          <button
            onClick={() =>
              toast('AI answers will be connected to an AI service in a later integration step.')
            }
          >
            <Sparkles />
          </button>
        </div>
      </GenericPage>
    );
  }

  function CreateModal() {
    return (
      <div
        className="modal-backdrop"
        onClick={() => setShowCreate(false)}
      >
        <div
          className="modal-sheet"
          onClick={e => e.stopPropagation()}
        >
          <div className="modal-handle" />

          <div className="modal-head">
            <h2>Create a listing</h2>
            <button onClick={() => setShowCreate(false)}>
              <X />
            </button>
          </div>

          <label className="field-label">
            What do you want to post?
          </label>

          <select
            className="plain-input"
            value={listing.category}
            onChange={e =>
              setListing({ ...listing, category: e.target.value })
            }
          >
            {['Products', 'Services', 'Property', 'Worker', 'Business'].map(x => (
              <option key={x} value={x}>{x}</option>
            ))}
          </select>

          <label className="field-label">Title</label>
          <input
            className="plain-input"
            placeholder="Enter title"
            value={listing.title}
            onChange={e =>
              setListing({ ...listing, title: e.target.value })
            }
          />

          <label className="field-label">Price / Rate</label>
          <input
            className="plain-input"
            placeholder="e.g. Rs. 5,000"
            value={listing.price}
            onChange={e =>
              setListing({ ...listing, price: e.target.value })
            }
          />

          <label className="field-label">Description</label>
          <textarea
            className="plain-input"
            rows="3"
            placeholder="Add details..."
            value={listing.description}
            onChange={e =>
              setListing({ ...listing, description: e.target.value })
            }
          />

          <div className="manual-area">
            <MapPin size={16} />
            Listing area:
            <b>{area}, Swabi</b>

            <button
              onClick={() => {
                setShowCreate(false);
                setShowLocation(true);
              }}
            >
              Change
            </button>
          </div>

          <button
            className="primary-btn full"
            onClick={() => {
              if (!listing.title.trim()) {
                toast('Please enter a title.');
                return;
              }

              setShowCreate(false);

              toast(
                'Draft saved on this device. Connect database to publish listings for everyone.'
              );

              setListing({
                title: '',
                price: '',
                category: 'Products',
                description: ''
              });
            }}
          >
            Save draft
          </button>
        </div>
      </div>
    );
  }

  function LocationModal() {
    return (
      <div
        className="modal-backdrop"
        onClick={() => setShowLocation(false)}
      >
        <div
          className="modal-sheet"
          onClick={e => e.stopPropagation()}
        >
          <div className="modal-handle" />

          <div className="modal-head">
            <div>
              <h2>Select your location</h2>
              <p className="muted">Choose your area manually</p>
            </div>

            <button onClick={() => setShowLocation(false)}>
              <X />
            </button>
          </div>

          <div className="manual-notice">
            <MapPin size={17} />
            Manual selection only · GPS is not used
          </div>

          {areas.map(a => (
            <button
              className={`area-option ${area === a ? 'chosen' : ''}`}
              key={a}
              onClick={() => setArea(a)}
            >
              <MapPin size={16} />
              {a}
              <span>{area === a ? '●' : '○'}</span>
            </button>
          ))}

          <button
            className="primary-btn full"
            onClick={() => setShowLocation(false)}
          >
            Confirm location
          </button>
        </div>
      </div>
    );
  }

  let content;

  switch (page) {
    case 'Buy & Sell':
      content = <ListingsPage />;
      break;

    case 'Services':
      content = <ServicesPage />;
      break;

    case 'Book Ride':
      content = <BookRidePage />;
      break;

    case 'Property':
      content = <PropertyPage />;
      break;

    case 'Categories':
      content = <CategoriesPage />;
      break;

    case 'Chat':
      content = <ChatPage />;
      break;

    case 'Membership':
      content = <MembershipPage />;
      break;

    case 'Hire Worker':
      content = <HirePage />;
      break;

    case 'Profile':
      content = <ProfilePage />;
      break;

    case 'Businesses':
      content = (
        <GenericPage
          title="Local Businesses"
          subtitle="Discover shops around you"
        >
          <div className="business-card">
            <Store />

            <div>
              <b>List your local business</b>
              <p>Help neighbours discover your shop.</p>
            </div>

            <button onClick={() => setShowCreate(true)}>
              Add
            </button>
          </div>
        </GenericPage>
      );
      break;

    case 'AI':
      content = <AssistantPage />;
      break;

    default:
      content = <HomePage />;
  }

  return (
    <div className="app-shell">
      {content}

      {showLocation && <LocationModal />}
      {showCreate && <CreateModal />}

      {notice && <div className="toast">{notice}</div>}

      <button
        className="ai-fab"
        onClick={() => go('AI')}
      >
        <Sparkles size={20} />
        <span>Ask AI</span>
      </button>
    </div>
  );
}

export default App;
