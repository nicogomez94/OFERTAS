import { useMemo, useState } from "react";

const desktopCategories = [
  { label: "Carniceria", icon: "restaurant" },
  { label: "Vineria", icon: "wine_bar" },
  { label: "Ferreteria", icon: "construction" },
  { label: "Almacen", icon: "shopping_basket" },
  { label: "Heladeria", icon: "icecream" },
  { label: "Farmacia", icon: "medical_services" },
  { label: "Talleres", icon: "directions_car" },
  { label: "Indumentaria", icon: "checkroom" },
];

const desktopDeals = [
  {
    merchant: "Carniceria El Gaucho",
    title: "Asado de Tira Premium x Kg",
    oldPrice: "$8.500",
    price: "$5.950",
    discount: "-30%",
    timer: "Termina en 04:12:30",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDolmDwE0P73Oup7LjMkA0J5-tTnvcY7VH06aczH-Kmyj1GmfiJ8-dpVZPeudyqs9LxgvSxY0LghsK_ePchvsgbAty7q_A4VpvNjP2aaIi__5loPqNKYaXKSTJztxI7yvpL5e2CmuHSy7Yi0Xl31mgzRj51faH0D4jBLGp0H-0E7DEqqDb7vjgDpVp5l0i1pXBpFsQuxLUGFc8S_Qi5cOFS5ZHSQ7W5o_S22uKnmdehqsOKgYMSvRwYgK91enTHo99czsnat4F2bR4w",
  },
  {
    merchant: "Vineria Los Toneles",
    title: "Malbec Reserva - Edicion Limitada",
    oldPrice: "Por unidad",
    price: "$4.200",
    discount: "2x1",
    timer: "Hoy ultimo dia",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1400&q=80",
  },
  {
    merchant: "Panaderia El Sol",
    title: "Pan de Campo de Masa Madre",
    oldPrice: "$1.200",
    price: "$1.020",
    discount: "-15%",
    timer: "Termina en 02:45:12",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAeaIqqREIxQfi9LV0UlTzFFDtU3qWFdexw4wGXJ1LovSfe_VFkVOVjC1GZ_rgncYWKp2wuxykehGjFiqKxwUW0Ggyi_xkQi_8tCITYOd_2CysfwPbILT-1NM_ExiR35hiZGG2-viihQMghwE6Fscfy6PFakZSYosFDnoChqsX-r-FeVhKTui6v2HbywBqdpqT6AVY2OEidNeKidJ7cxuLWVK2PeWS_HelwYjCiLY-ZRsLthjh0VSXZ886CJlDfLR1sxjFoAmFFE831",
  },
];

const mobileOffers = [
  {
    merchant: "Carniceria El Gaucho",
    title: "Asado de Tira x Kg",
    oldPrice: "$8.500",
    price: "$5.950",
    discount: "-30%",
    timer: "Vence en 3 dias",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDolmDwE0P73Oup7LjMkA0J5-tTnvcY7VH06aczH-Kmyj1GmfiJ8-dpVZPeudyqs9LxgvSxY0LghsK_ePchvsgbAty7q_A4VpvNjP2aaIi__5loPqNKYaXKSTJztxI7yvpL5e2CmuHSy7Yi0Xl31mgzRj51faH0D4jBLGp0H-0E7DEqqDb7vjgDpVp5l0i1pXBpFsQuxLUGFc8S_Qi5cOFS5ZHSQ7W5o_S22uKnmdehqsOKgYMSvRwYgK91enTHo99czsnat4F2bR4w",
    address: "Av. H. Yrigoyen 234, San Rafael",
  },
  {
    merchant: "Vineria Don Pedro",
    title: "Malbec Reserva 2021",
    oldPrice: "$12.000",
    price: "$9.000",
    discount: "-25%",
    timer: "Vence en 5 dias",
    image:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1400&q=80",
    address: "Av. Balloffet 112, San Rafael",
  },
  {
    merchant: "Ferreteria San Martin",
    title: "Taladro Percutor 750W",
    oldPrice: "$85.000",
    price: "$51.000",
    discount: "-40%",
    timer: "Vence manana",
    image:
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1400&q=80",
    address: "San Martin 548, San Rafael",
  },
];

const mobileRubros = [
  {
    name: "Carniceria",
    offers: "4 ofertas activas",
    image:
      "https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Vineria",
    offers: "3 ofertas activas",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Ferreteria",
    offers: "2 ofertas activas",
    image:
      "https://images.unsplash.com/photo-1581147036324-cf3e07bb58d8?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Verduleria",
    offers: "1 oferta activa",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Panaderia",
    offers: "2 ofertas activas",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Farmacia",
    offers: "0 ofertas activas",
    image:
      "https://images.unsplash.com/photo-1584362917165-526a968579e8?auto=format&fit=crop&w=500&q=80",
  },
];

const mobileTabs = [
  { id: "offers", label: "Ofertas", icon: "sell" },
  { id: "rubros", label: "Rubros", icon: "category" },
  { id: "mapa", label: "Mapa", icon: "map" },
  { id: "favoritos", label: "Favoritos", icon: "favorite" },
];

function Icon({ name, fill = false }) {
  return (
    <span
      className="material-symbols-outlined"
      style={{ fontVariationSettings: `'FILL' ${fill ? 1 : 0}, 'wght' 500` }}
    >
      {name}
    </span>
  );
}

const mapPins = [
  {
    id: "a",
    top: "38%",
    left: "22%",
    label: "Carniceria",
    sublabel: "El Gaucho",
    discount: "-30%",
    price: "$5.950",
    category: "carniceria",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDolmDwE0P73Oup7LjMkA0J5-tTnvcY7VH06aczH-Kmyj1GmfiJ8-dpVZPeudyqs9LxgvSxY0LghsK_ePchvsgbAty7q_A4VpvNjP2aaIi__5loPqNKYaXKSTJztxI7yvpL5e2CmuHSy7Yi0Xl31mgzRj51faH0D4jBLGp0H-0E7DEqqDb7vjgDpVp5l0i1pXBpFsQuxLUGFc8S_Qi5cOFS5ZHSQ7W5o_S22uKnmdehqsOKgYMSvRwYgK91enTHo99czsnat4F2bR4w",
    address: "Av. H. Yrigoyen 234",
    timer: "Vence en 3 dias",
  },
  {
    id: "b",
    top: "58%",
    left: "60%",
    label: "Vineria",
    sublabel: "Don Pedro",
    discount: "-25%",
    price: "$9.000",
    category: "vineria",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=400&q=80",
    address: "Av. Balloffet 112",
    timer: "Vence en 5 dias",
  },
  {
    id: "c",
    top: "25%",
    left: "58%",
    label: "Ferreteria",
    sublabel: "San Martin",
    discount: "-40%",
    price: "$51.000",
    category: "ferreteria",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=400&q=80",
    address: "San Martin 548",
    timer: "Vence manana",
    urgent: true,
  },
  {
    id: "d",
    top: "70%",
    left: "30%",
    label: "Panaderia",
    sublabel: "El Sol",
    discount: "-15%",
    price: "$1.020",
    category: "panaderia",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAeaIqqREIxQfi9LV0UlTzFFDtU3qWFdexw4wGXJ1LovSfe_VFkVOVjC1GZ_rgncYWKp2wuxykehGjFiqKxwUW0Ggyi_xkQi_8tCITYOd_2CysfwPbILT-1NM_ExiR35hiZGG2-viihQMghwE6Fscfy6PFakZSYosFDnoChqsX-r-FeVhKTui6v2HbywBqdpqT6AVY2OEidNeKidJ7cxuLWVK2PeWS_HelwYjCiLY-ZRsLthjh0VSXZ886CJlDfLR1sxjFoAmFFE831",
    address: "Rivadavia 890",
    timer: "Termina en 02:45",
  },
];

function MapView() {
  const [selected, setSelected] = useState(null);
  const active = mapPins.find((p) => p.id === selected);

  return (
    <div className="mobile-map">
      <div className="map-tiles">
        <div className="map-block map-block-park" />
        <div className="map-block map-block-park-2" />
        <div className="map-road map-road-h map-road-h1" />
        <div className="map-road map-road-h map-road-h2" />
        <div className="map-road map-road-h map-road-h3" />
        <div className="map-road map-road-h map-road-h4" />
        <div className="map-road map-road-v map-road-v1" />
        <div className="map-road map-road-v map-road-v2" />
        <div className="map-road map-road-v map-road-v3" />
        <div className="map-road map-road-v map-road-v4" />
        <div className="map-avenue map-avenue-h" />
        <div className="map-avenue map-avenue-v" />
        <div className="map-label-street map-street-1">San Martin</div>
        <div className="map-label-street map-street-2">Yrigoyen</div>
        <div className="map-label-street map-street-3">Rivadavia</div>
      </div>

      {mapPins.map((pin) => (
        <button
          key={pin.id}
          className={`map-pin map-pin-${pin.id} ${selected === pin.id ? "map-pin-active" : ""} ${pin.urgent ? "map-pin-urgent" : ""}`}
          style={{ top: pin.top, left: pin.left }}
          onClick={() => setSelected(selected === pin.id ? null : pin.id)}
        >
          <span className="map-pin-icon"><Icon name="location_on" fill /></span>
          <span className="map-pin-label">{pin.discount}</span>
        </button>
      ))}

      {selected && (
        <button className="map-backdrop" onClick={() => setSelected(null)} />
      )}

      {active ? (
        <div className="map-bottom-sheet map-bottom-sheet-open">
          <div className="map-sheet-handle" />
          <div className="map-sheet-inner">
            <img src={active.image} alt={active.label} className="map-sheet-img" />
            <div className="map-sheet-info">
              <p className="map-sheet-merchant">{active.label} · {active.sublabel}</p>
              <h4 className="map-sheet-title">{active.label === "Carniceria" ? "Asado de Tira x Kg" : active.label === "Vineria" ? "Malbec Reserva 2021" : active.label === "Ferreteria" ? "Taladro Percutor 750W" : "Pan de Masa Madre"}</h4>
              <div className="map-sheet-row">
                <strong className="map-sheet-price">{active.price}</strong>
                <span className={`map-sheet-timer ${active.urgent ? "urgent" : ""}`}>
                  <Icon name={active.urgent ? "alarm" : "schedule"} /> {active.timer}
                </span>
              </div>
              <div className="map-sheet-address"><Icon name="location_on" /> {active.address}, San Rafael</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="map-bottom-sheet">
          <div className="map-sheet-handle" />
          <p className="map-hint"><Icon name="ads_click" /> Tocá un pin para ver la oferta</p>
          <div className="map-pin-count">{mapPins.length} ofertas cerca tuyo</div>
        </div>
      )}
    </div>
  );
}

function MobileApp() {
  const [activeTab, setActiveTab] = useState("offers");
  const [activeCategory, setActiveCategory] = useState("Todas");
  const [fxClass, setFxClass] = useState("");

  const panel = useMemo(() => {
    if (activeTab === "offers") {
      return (
        <div className="mobile-offers">
          <div className="mobile-search">
            <Icon name="search" />
            <input placeholder="Buscar ofertas, comercios..." />
          </div>
          <div className="mobile-chip-row">
            {["Todas", "Carniceria", "Vineria", "Ferreteria"].map((item) => (
              <button
                key={item}
                className={`mobile-chip ${activeCategory === item ? "active" : ""}`}
                onClick={() => setActiveCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="mobile-alert">
            <div className="mobile-alert-icon">
              <Icon name="bolt" fill />
            </div>
            <div>
              <h4>12 ofertas activas en San Rafael</h4>
              <p>Las ofertas vencen automaticamente</p>
            </div>
          </div>
          <div className="mobile-offer-list">
            {mobileOffers.map((offer, idx) => (
              <article
                className="mobile-offer-card"
                key={offer.title}
                style={{ animationDelay: `${idx * 0.08}s` }}
              >
                <div className="mobile-image-wrap">
                  <img src={offer.image} alt={offer.title} />
                  <span className="mobile-badge-discount">{offer.discount}</span>
                  <span className="mobile-badge-timer">
                    <Icon name="schedule" /> {offer.timer}
                  </span>
                </div>
                <div className="mobile-offer-content">
                  <p className="merchant">{offer.merchant}</p>
                  <h3>{offer.title}</h3>
                  <div className="mobile-pricing">
                    <span>{offer.oldPrice}</span>
                    <strong>{offer.price}</strong>
                  </div>
                  <div className="mobile-location-row">
                    <span>
                      <Icon name="location_on" /> {offer.address}
                    </span>
                    <button>Ver mapa</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      );
    }

    if (activeTab === "rubros") {
      return (
        <div className="mobile-rubros">
          <p className="mobile-section-title">Comercios de San Rafael por rubro</p>
          <div className="mobile-rubros-list">
            {mobileRubros.map((rubro, idx) => (
              <article
                className="mobile-rubro-card"
                key={rubro.name}
                style={{ animationDelay: `${idx * 0.07}s` }}
              >
                <img src={rubro.image} alt={rubro.name} />
                <div>
                  <h4>{rubro.name}</h4>
                  <p>{rubro.offers}</p>
                </div>
                <Icon name="chevron_right" />
              </article>
            ))}
          </div>
        </div>
      );
    }

    if (activeTab === "favoritos") {
      return (
        <div className="mobile-favs">
          <p className="mobile-section-title">2 ofertas guardadas</p>
          <div className="mobile-fav-list">
            {mobileOffers.slice(2).concat(mobileOffers[1]).map((offer, idx) => (
              <article
                className="mobile-fav-card"
                key={`${offer.title}-${idx}`}
                style={{ animationDelay: `${idx * 0.08}s` }}
              >
                <img src={offer.image} alt={offer.title} />
                <div>
                  <p className="merchant">{offer.merchant}</p>
                  <h4>{offer.title}</h4>
                  <div className="mobile-pricing">
                    <span>{offer.oldPrice}</span>
                    <strong>{offer.price}</strong>
                  </div>
                  <div className={`fav-time ${idx === 0 ? "danger" : "safe"}`}>
                    <Icon name="alarm" /> {idx === 0 ? "Vence manana!" : "5 dias restantes"}
                  </div>
                </div>
                <button className="heart-btn">
                  <Icon name="favorite" fill />
                </button>
              </article>
            ))}
          </div>
          <div className="mobile-empty-state">
            <Icon name="favorite" />
            <p>Guarda mas ofertas de San Rafael</p>
          </div>
        </div>
      );
    }

    return <MapView />;

  }, [activeCategory, activeTab]);

  const handleTab = (tabId, index) => {
    if (tabId === activeTab) return;
    const currentIndex = mobileTabs.findIndex((t) => t.id === activeTab);
    setFxClass(index > currentIndex ? "tab-fx-slide-right" : "tab-fx-slide-left");
    setActiveTab(tabId);
  };

  return (
    <section className="mobile-only">
      <div className="mobile-glow mobile-glow-a" />
      <div className="mobile-glow mobile-glow-b" />
      <div className="mobile-screen">
        <header className="phone-header">
          {activeTab === "offers" ? (
            <>
              <div className="brand-row">
                <h1 className="brand-logo"><Icon name="sell" fill />OfertaCity</h1>
                <button className="location-pill">
                  <Icon name="location_on" /> San Rafael, Mza
                </button>
              </div>
            </>
          ) : (
            <div className="sub-header-row">
              <button className="back-btn">
                <Icon name="arrow_back" />
              </button>
              <h2>
                {activeTab === "rubros"
                  ? "Rubros"
                  : activeTab === "favoritos"
                    ? "Mis Favoritos"
                    : "Mapa"}
              </h2>
              <span />
            </div>
          )}
        </header>
        <main className={`phone-content ${fxClass}`}>{panel}</main>
        <footer className="phone-tabs">
          {mobileTabs.map((tab, index) => (
            <button
              className={activeTab === tab.id ? "active" : ""}
              key={tab.id}
              onClick={() => handleTab(tab.id, index)}
            >
              <Icon name={tab.icon} fill={activeTab === tab.id} />
              <span>{tab.label}</span>
            </button>
          ))}
        </footer>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="app-root">
      <div className="bg-ambient bg-ambient-a" />
      <div className="bg-ambient bg-ambient-b" />

      <div className="desktop-only">
        <header className="top-nav">
          <div className="nav-wrap">
            <div className="nav-left">
              <a href="#" className="logo">
                OfertaCity
              </a>
              <nav>
                <a href="#" className="active">
                  Explore
                </a>
                <a href="#">Trending</a>
                <a href="#">Collections</a>
                <a href="#">Categories</a>
              </nav>
            </div>
            <div className="nav-right">
              <button>
                <Icon name="location_on" />
              </button>
              <button>
                <Icon name="favorite" />
              </button>
              <button className="signin-btn">Sign In</button>
            </div>
          </div>
        </header>

        <main className="desktop-main">
          <section className="hero">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLG-eeLRn51mjNYTRxKJZTTligp9SqO36UBiUfsDBbOs-0cntK0TDKt0160ZnqLalYJtcPrNCHIUmvZJYv6Gu7xkqtpXQGSKjjh_N5LsMXomd4UmgV0w6mMg5GIXyo-KHRBMKXHgC0CGDljo9XX1ZkfR6wopqH34tQeyR9nsTIo6iajjLYXzVzPhLcSzMiaLmvCzzZKYdjznw0U_U_1guuHaf462OJLLeQqIsnv4Ct527iSrTYt-sdACuyIQYk_clMC-2RUEKNVJ4z"
              alt="San Rafael"
            />
            <div className="hero-overlay" />
            <div className="hero-content">
              <h1>
                Descubri lo mejor
                <br />
                de San Rafael.
              </h1>
              <p>
                Curamos las ofertas mas exclusivas de los comercios locales para que vivas tu
                ciudad con estilo.
              </p>
              <div className="hero-search">
                <div className="hero-location">
                  <Icon name="location_on" />
                  <span>San Rafael, Mza</span>
                </div>
                <div className="hero-input">
                  <Icon name="search" />
                  <input type="text" placeholder="Buscar vinerias, carnicerias..." />
                </div>
                <button>Buscar</button>
              </div>
              <div className="hero-meta">
                <span>12 ofertas activas</span>
                <small>actualizado hace 5 minutos</small>
              </div>
            </div>
          </section>

          <section className="section block-categories">
            <div className="section-header">
              <h2>Explorar por rubro</h2>
              <a href="#">Ver todos</a>
            </div>
            <div className="category-strip">
              {desktopCategories.map((cat, idx) => (
                <article key={cat.label} style={{ animationDelay: `${idx * 0.06}s` }}>
                  <div className="category-icon">
                    <Icon name={cat.icon} />
                  </div>
                  <p>{cat.label}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="section">
            <div className="section-title-row">
              <h2>Ofertas Destacadas</h2>
              <div className="line" />
              <button>
                <Icon name="filter_list" />
              </button>
              <button>
                <Icon name="sort" />
              </button>
            </div>
            <div className="deal-grid">
              {desktopDeals.map((deal, idx) => (
                <article className="deal-card" key={deal.title} style={{ animationDelay: `${idx * 0.08}s` }}>
                  <div className="deal-media">
                    <img src={deal.image} alt={deal.title} />
                    <span className="badge badge-discount">{deal.discount}</span>
                    <span className="badge badge-timer">
                      <Icon name="schedule" />
                      {deal.timer}
                    </span>
                  </div>
                  <div className="deal-body">
                    <p>{deal.merchant}</p>
                    <h3>{deal.title}</h3>
                    <div className="deal-bottom">
                      <div>
                        <span>{deal.oldPrice}</span>
                        <strong>{deal.price}</strong>
                      </div>
                      <button>
                        <Icon name="shopping_cart" fill />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="load-wrap">
              <button className="load-btn">Cargar mas ofertas</button>
            </div>
          </section>
        </main>

        <footer className="desktop-footer">
          <div className="footer-grid">
            <div>
              <h3>OfertaCity</h3>
              <p>
                Curamos las mejores experiencias de compra en San Rafael, Mendoza. Calidad
                editorial para ofertas locales.
              </p>
            </div>
            <div>
              <h4>Explorar</h4>
              <a href="#">About Us</a>
              <a href="#">San Rafael City Guide</a>
              <a href="#">Contact</a>
            </div>
            <div>
              <h4>Para Negocios</h4>
              <a href="#">Merchant Portal</a>
              <a href="#">Publicar Oferta</a>
            </div>
            <div>
              <h4>Legal</h4>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
          <div className="footer-end">© 2026 OfertaCity Urban Curator. All rights reserved.</div>
        </footer>
      </div>

      <MobileApp />
    </div>
  );
}
