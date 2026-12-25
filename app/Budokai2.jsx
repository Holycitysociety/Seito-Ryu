
import React, { useState, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { createThirdwebClient } from 'thirdweb';
import { ThirdwebProvider, AutoConnect, useActiveAccount, useActiveWallet, useConnectModal, useIsAutoConnecting, useDisconnect } from 'thirdweb/react';
import { inAppWallet } from 'thirdweb/wallets';

const clientId = import.meta.env.VITE_THIRDWEB_CLIENT_ID;
const client = clientId ? createThirdwebClient({ clientId }) : null;

const wallets = [
  inAppWallet({
    auth: {
      options: ['email','google','passkey']
    }
  })
];

const appMetadata = {
  name:'Seito-ryū',
  description:'Ki Musubi · Ki Kōen Wallet',
  url:window.location.origin,
  logoUrl:window.location.origin+'/assets/seito-mon.png'
};

const paths = [
  {
    label:'I want to learn',
    jp:'稽古',
    title:'A different approach to learning',
    intro:'Martial education begins with a foundation of etiquette, safe practice and understanding.',
    next:'Discover the founding community',
    detail:'Our educational undertaking brings together structured learning, small cohorts and personal cultivation.',
    link:'/app/budokai.html',
    action:'Explore the Society'
  },
  {
    label:'I already practise',
    jp:'稽古帳',
    title:'Record what you practice',
    intro:'How much of what you learn in a class remains with you years later?',
    next:'A lifetime of learning',
    detail:'Begin a personal journal of practice and reflection with Keikochō, irrespective of your school or affiliation.',
    link:'/app/keikocho.html',
    action:'Open Keikochō'
  },
  {
    label:'I teach',
    jp:'指導',
    title:'Cultivating martial education',
    intro:'What might become possible if teachers could share their knowledge without abandoning their traditions?',
    next:'The founding community',
    detail:'Explore our approach to educational collaboration and the formation of the Holy City Budō Society.',
    link:'/app/#instructors',
    action:'Explore instructor participation'
  },
  {
    label:'I am interested in research',
    jp:'実験場',
    title:'The Jikkenjō',
    intro:'What knowledge might be recovered through comparative study of Japanese martial traditions?',
    next:'A continuing inquiry',
    detail:'Explore the idea of collaborative research, documentation and responsible inquiry across Aikidō, Jūdō and Jūjutsu.',
    link:'/app/budokai.html',
    action:'Explore the Society'
  },
  {
    label:'I wish to support the undertaking',
    jp:'気後援',
    title:'The Founding Days',
    intro:'What does it take to establish a living institution of martial education and culture?',
    next:'The fruits of patronage',
    detail:'Discover the community and educational undertaking that founding patronage could help sustain.',
    link:'/app/#patrons',
    action:'Explore patronage'
  },
];

const storageKey = 'seito-budokai2-discovery';

function readDiscovery() {
  try {
    const x = Number(sessionStorage.getItem(storageKey));

    return sessionStorage.getItem(storageKey) !== null
      && Number.isInteger(x)
      && x >= 0
      && x < paths.length
      ? x : null;
  } catch {
    return null;
  }
}

function Torii() {
  return (
    <svg
      className="torii"
      viewBox="0 0 260 205"
      aria-hidden="true"
    >
      <circle cx="130" cy="100" r="74"
        fill="#d4b57b" opacity=".08"/>

      <circle cx="130" cy="100" r="63"
        fill="none" stroke="#d4b57b" opacity=".45"/>

      <path
        d="M16 23 Q130 40 244 23 L240 12 Q130 29 20 12Z"
        fill="#32323a"
      />

      <path
        d="M19 23 Q130 40 241 23 L237 35 Q130 50 23 35Z M42 65 H218 V75 H42Z M62 35 L55 183 H72 L79 37Z M181 37 L188 183 H205 L198 35Z"
        fill="#ad4a37"
      />

      <rect x="119" y="41" width="22" height="24"
        fill="#1b2029" stroke="#d4b57b"/>

      <text x="130" y="57"
        fill="#f4dfb6"
        fontSize="11"
        textAnchor="middle">
        聖都
      </text>

      <text x="130" y="123"
        fill="#f0d49b"
        fontSize="30"
        textAnchor="middle">
        結び
      </text>
    </svg>
  );
}

function Journey() {

  const account = useActiveAccount();
  const wallet = useActiveWallet();
  const reconnecting = useIsAutoConnecting();

  const {connect,isConnecting} = useConnectModal();
  const {disconnect} = useDisconnect();

  const signedIn = Boolean(
    client && account && wallet?.id === wallets[0].id
  );

  const pending = useRef(false);

  const [choice,setChoice] = useState(readDiscovery);

  const [stage,setStage] = useState(
    () => readDiscovery() === null
      ? 'arrival'
      : 'post'
  );

  const [error,setError] = useState('');
  const [article,setArticle] = useState(0);

  const selected = choice === null
    ? null
    : paths[choice];

  const busy = reconnecting || isConnecting;

  function choose(i) {
    setChoice(i);
    setArticle(0);
    setStage('post');

    try {
      sessionStorage.setItem(storageKey,String(i));
    } catch {}
  }

  async function signIn() {

    setError('');

    if (signedIn) {
      setStage(selected ? 'post' : 'interest');
      setArticle(1);
      return;
    }

    if (!client) {
      setError(
        'Sign-in is temporarily unavailable. Please continue exploring.'
      );
      return;
    }

    if (busy || pending.current) return;

    pending.current = true;

    try {

      await connect({
        client,
        wallets,
        appMetadata,
        showAllWallets:false,
        setActive:true,
        title:'Seito-ryū',
        titleIcon:'/assets/seito-mon.png',
        size:'compact',
        theme:'dark'
      });

      setArticle(1);
      setStage(selected ? 'post' : 'interest');

    } catch {

      setError(
        'Sign-in was cancelled or could not be completed. Please try again.'
      );

    } finally {

      pending.current=false;

    }
  }

  function signOut() {

    if (wallet) disconnect(wallet);

    setStage('arrival');
    setChoice(null);
    setArticle(0);
    setError('');

    try {
      sessionStorage.removeItem(storageKey);
    } catch {}

  }

  return (

    <div className="journey">

      {client && (
        <AutoConnect
          client={client}
          wallets={wallets}
          appMetadata={appMetadata}
          timeout={15000}
        />
      )}

      <header>

        <a
          className="brand"
          href="/app/budokai2.html"
        >
          <img src="/assets/seito-mon.png" alt=""/>
          聖都合気武道会
        </a>

        {signedIn ? (

          <button
            className="quiet"
            onClick={signOut}
          >
            Sign out
          </button>

        ) : (

          <button
            className="quiet"
            onClick={signIn}
            disabled={busy}
          >
            {busy ? 'Connecting…' : 'Sign in'}
          </button>

        )}

      </header>

      {stage === 'arrival' ? (

        <main className="hero">

          <section className="panel">

            <p className="eyebrow">
              Charleston · South Carolina
            </p>

            <Torii/>

            <h1>Holy City Budō Society</h1>

            <p>
              Discover a new undertaking in Japanese martial
              education, research and community.
            </p>

            <button
              className="primary wide"
              onClick={()=>setStage('interest')}
            >
              Begin your discovery
            </button>

            <a
              className="quiet"
              href="/app/budokai.html"
            >
              About the Society
            </a>

          </section>

        </main>

      ) : (

        <main className="inner">

          <section className="panel">

            {stage === 'interest' ? (

              <>

                <p className="eyebrow">
                  Your discovery
                </p>

                <div className="jp">志</div>

                <h1>What brings you here?</h1>

                <div className="choices">

                  {paths.map((p,i)=>(

                    <button
                      key={p.jp}
                      onClick={()=>choose(i)}
                    >
                      {p.label}
                      <span aria-hidden="true">›</span>
                    </button>

                  ))}

                </div>

                <button
                  className="quiet"
                  onClick={()=>setStage('arrival')}
                >
                  Return to the entrance
                </button>

              </>

            ) : selected && (

              <>

                <p className="eyebrow">

                  {signedIn
                    ? 'Your discovery · Connected'
                    : 'Discover the Society'}

                </p>

                <article
                  className="post"
                  aria-live="polite"
                >

                  <div className="jp">
                    {selected.jp}
                  </div>

                  <h1>
                    {article===0
                      ? selected.title
                      : selected.next}
                  </h1>

                  <p>
                    {article===0
                      ? selected.intro
                      : selected.detail}
                  </p>

                </article>

                <div className="steps">

                  <button
                    aria-label="Previous post"
                    disabled={article===0}
                    onClick={()=>setArticle(0)}
                  >
                    ‹
                  </button>

                  <span className="fine">
                    {article+1} / 2
                  </span>

                  <button
                    aria-label="Next post"
                    disabled={article===1}
                    onClick={()=>setArticle(1)}
                  >
                    ›
                  </button>

                </div>

                {signedIn ? (

                  <>

                    <a
                      className="action primary wide"
                      href={selected.link}
                    >
                      {selected.action}
                    </a>

                    <p className="fine">
                      Your interest is not an application
                      or membership.
                    </p>

                  </>

                ) : (

                  <>

                    <button
                      className="primary wide"
                      onClick={signIn}
                      disabled={busy}
                    >
                      {busy
                        ? 'Connecting…'
                        : 'Sign in to continue your journey'}
                    </button>

                    <p className="fine">
                      Free account · No membership commitment
                    </p>

                  </>

                )}

                <button
                  className="quiet"
                  onClick={()=>setStage('interest')}
                >
                  Discover another interest
                </button>

              </>

            )}

          </section>

        </main>

      )}

      {error && (

        <p
          role="alert"
          className="error panel"
        >
          {error}
        </p>

      )}

      <footer className="fine">

        {signedIn
          ? 'Thirdweb identity connected. Discovery choices are stored only for this browser tab.'
          : 'Public information remains available without an account.'}

        {' · '}

        <a href="/app/budokai.html">
          Society information
        </a>

      </footer>

    </div>

  );
}

createRoot(
  document.getElementById('root')
).render(
  <ThirdwebProvider>
    <Journey/>
  </ThirdwebProvider>
);
