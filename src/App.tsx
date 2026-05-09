import { useEffect, useState } from 'react'
import './App.css'

const asset = (name: string) => `${import.meta.env.BASE_URL}figma-assets/${name}`

const bikes = [
  {
    title: 'Sporty 4',
    image: 'bike-sporty.webp',
    description:
      'The iconic frame brought to a new performance height as a sporty, active ride.',
    price: '$ 2 590',
  },
  {
    title: 'Ride in town ST',
    image: 'bike-town.webp',
    description:
      'An open frame for an upright riding position as the most comfortable ride in town.',
    price: '$ 2 590',
  },
  {
    title: 'Agile ride 3',
    image: 'bike-agile.webp',
    description:
      'The lightweight frame that has earned its street tread as a sleek, agile ride.',
    price: '$ 2 090',
  },
]

const details = [
  {
    title: 'Auto Unlock',
    description:
      "The app senses when you're nearby to unlock automatically. GPS tracking so you know where your bike is and can track it anytime.",
    images: [
      { src: 'detail-auto.webp', className: 'wide' },
      { src: 'detail-cockpit.webp', className: 'square' },
    ],
  },
  {
    title: 'Range & Integrated lights',
    description:
      'The removable battery has up to 70km battery autonomy and weighs only 2.4 kg. Lights integrated into the frame give you always-on visibility day and night.',
    images: [
      { src: 'detail-battery.webp', className: 'wide' },
      { src: 'detail-frame.webp', className: 'square flip' },
    ],
  },
  {
    title: 'Hydraulic disc brakes & Lightweight',
    description:
      'Brakes with total stopping power the second you make contact. The removable battery has up to 70km battery autonomy and weighs only 2.4 kg. Lights integrated into the frame give you always-on visibility day and night.',
    images: [
      { src: 'detail-wheel.webp', className: 'square' },
      { src: 'detail-brake.webp', className: 'wide' },
    ],
  },
]

const menuItems = [
  ['Home', '#home'],
  ['About Us', '#about'],
  ['Compare Bikes', '#compare'],
  ['Details', '#details'],
  ['Contacts', '#contacts'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('menu-is-open', menuOpen)

    return () => document.body.classList.remove('menu-is-open')
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <div className="site-shell">
        <Header onMenuOpen={() => setMenuOpen(true)} />

        <main>
          <section className="hero section" id="home" aria-labelledby="hero-title">
            <div className="container hero__content">
              <h1 id="hero-title">Take the Streets</h1>
            </div>
          </section>

          <section className="intro section" id="about" aria-labelledby="intro-title">
            <div className="container intro__grid">
              <h2 id="intro-title">Move Free</h2>
              <p>
                Shift your ride, not gears. Find the fastest way to move in the city as
                the bike adapts intuitively to power the speed you need.
              </p>
            </div>
          </section>

          <section
            className="compare section"
            id="compare"
            aria-labelledby="compare-title"
          >
            <div className="container">
              <h2 id="compare-title" className="section-title">
                Compare Bikes
              </h2>
              <div className="bike-grid">
                {bikes.map((bike) => (
                  <article className="bike-card" key={bike.title}>
                    <img src={asset(bike.image)} alt={`${bike.title} bike`} />
                    <h3>{bike.title}</h3>
                    <p>{bike.description}</p>
                    <strong>{bike.price}</strong>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section
            className="details section"
            id="details"
            aria-labelledby="details-title"
          >
            <div className="container">
              <h2 id="details-title" className="section-title">
                The Details
              </h2>
              <div className="detail-list">
                {details.map((detail, index) => (
                  <article className="detail-block" key={detail.title}>
                    <div className={`detail-images detail-images--${index + 1}`}>
                      {detail.images.map((image) => (
                        <div className={image.className} key={image.src}>
                          <img src={asset(image.src)} alt="" />
                        </div>
                      ))}
                    </div>
                    <h3>{detail.title}</h3>
                    <p>{detail.description}</p>
                  </article>
                ))}
              </div>
              <a className="button details__button" href="#compare">
                Explore
              </a>
            </div>
          </section>

          <section
            className="contacts section"
            id="contacts"
            aria-labelledby="contacts-title"
          >
            <div className="container contacts__layout">
              <h2 id="contacts-title" className="section-title">
                Contact us
              </h2>

              <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
                <label>
                  <span>Name</span>
                  <input name="name" type="text" placeholder="Name" />
                </label>
                <label>
                  <span>Email</span>
                  <input name="email" type="email" placeholder="Email" />
                </label>
                <label>
                  <span>Message</span>
                  <textarea name="message" placeholder="Message" rows={6} />
                </label>
                <button className="button" type="submit">
                  Send
                </button>
              </form>

              <address className="contact-info">
                <div>
                  <span>Phone</span>
                  <a href="tel:+123455555555">+1 234 5555-55-55</a>
                </div>
                <div>
                  <span>Email</span>
                  <a href="mailto:hello@miami.com">hello@miami.com</a>
                </div>
                <div>
                  <span>Address</span>
                  <p>
                    400 first ave.
                    <br />
                    suite 700
                    <br />
                    Minneapolis, MN 55401
                  </p>
                </div>
              </address>
            </div>
          </section>
        </main>

        <footer className="footer" aria-label="Street crossing cyclist image" />
      </div>

      <MenuOverlay isOpen={menuOpen} onClose={closeMenu} />
    </>
  )
}

function Header({ onMenuOpen }: { onMenuOpen: () => void }) {
  return (
    <header className="header">
      <a className="logo-link" href="#home" aria-label="MyBike home">
        <img src={asset('logo.svg')} alt="MyBike" />
      </a>
      <nav className="header-actions" aria-label="Quick actions">
        <a className="icon-button phone-link" href="tel:+123455555555" aria-label="Call us">
          <span className="phone-tooltip">+1 234 5555-55-55</span>
          <PhoneIcon />
        </a>
        <button
          className="icon-button"
          type="button"
          aria-label="Open menu"
          onClick={onMenuOpen}
        >
          <MenuIcon />
        </button>
      </nav>
    </header>
  )
}

function MenuOverlay({
  isOpen,
  onClose,
}: {
  isOpen: boolean
  onClose: () => void
}) {
  return (
    <div className={`menu-overlay ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
      <div className="menu-panel">
        <header className="menu-header">
          <a className="logo-link logo-link--dark" href="#home" onClick={onClose}>
            <img src={asset('logo-menu.svg')} alt="MyBike" />
          </a>
          <button className="icon-button icon-button--dark" type="button" onClick={onClose}>
            <span className="sr-only">Close menu</span>
            <CloseIcon />
          </button>
        </header>
        <nav className="menu-nav" aria-label="Main menu">
          {menuItems.map(([label, href]) => (
            <a href={href} key={href} onClick={onClose}>
              {label}
            </a>
          ))}
        </nav>
        <div className="menu-cta">
          <a href="tel:+123455555555">+1 234 5555-55-55</a>
          <a href="#contacts" onClick={onClose}>
            Book a test ride
          </a>
        </div>
      </div>
    </div>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.2 4.6c.5-.5 1.4-.5 1.9 0l1.6 1.6c.5.5.6 1.2.2 1.8l-.9 1.5c.9 1.7 2.4 3.2 4.1 4.1l1.5-.9c.6-.4 1.3-.3 1.8.2l1.6 1.6c.5.5.5 1.4 0 1.9l-1.2 1.2c-.7.7-1.8 1-2.8.7C10.4 16.9 7.1 13.6 5.7 9c-.3-1 0-2.1.7-2.8l.8-1.6Z" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7.25h16v1.5H4v-1.5Zm0 8h16v1.5H4v-1.5Z" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m5.6 4.5 13.9 13.9-1.1 1.1L4.5 5.6l1.1-1.1Zm12.8 0 1.1 1.1L5.6 19.5l-1.1-1.1L18.4 4.5Z" />
    </svg>
  )
}

export default App
