import { useStore } from '../context/StoreContext.jsx';
import { BRAND } from '../data/site.js';
import { InstagramIcon, PinterestIcon, WhatsAppIcon } from './Icons.jsx';

export default function Footer() {
  const { notify } = useStore();
  const subscribe = (e) => {
    e.preventDefault();
    // TODO: connect to your email tool (Mailchimp, Brevo…) when ready.
    e.target.reset();
    notify('Thanks! Look out for our next letter');
  };
  const cols = [
    ['Shop', [['Hampers', '#shop'], ['Flowers', '#shop'], ['Cakes', '#shop'], ['Plants', '#shop']]],
    ['Help', [['Track order', '#top'], ['Delivery & returns', '#top'], ['FAQs', '#top'], ['Corporate gifting', '#top']]],
  ];
  return (
    <footer className="band bg-[#1B260F] text-[#D7DEBC]">
      <div className="wrap">
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="font-serif text-[22px] font-semibold text-on no-underline">{BRAND.name}</a>
            <p className="mt-2.5 max-w-[28em] text-sm">{BRAND.tagline} Made by hand in small batches.</p>
            <form onSubmit={subscribe} className="mt-3.5 flex gap-2">
              <input type="email" required placeholder="Your email" aria-label="Email" className="min-h-[44px] flex-1 rounded-full border border-[#3B4A27] bg-[#243314] px-4 py-2.5 text-base text-on placeholder:text-[#94A07A]" />
              <button className="btn-flesh">Join</button>
            </form>
            <div className="mt-4 flex gap-2">
              {[[BRAND.instagram, 'Instagram', InstagramIcon], [BRAND.pinterest, 'Pinterest', PinterestIcon], [BRAND.whatsapp, 'WhatsApp', WhatsAppIcon]].map(([href, label, Icon]) => (
                <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full border border-[#3B4A27] hover:text-[#DDE7A6]">
                  <Icon />
                </a>
              ))}
            </div>
          </div>
          {cols.map(([title, links]) => (
            <div key={title}>
              <h4 className="mb-3 font-sans text-sm text-on">{title}</h4>
              <ul className="grid gap-2 text-sm">
                {links.map(([l, h]) => <li key={l}><a href={h} className="no-underline hover:text-[#DDE7A6]">{l}</a></li>)}
              </ul>
            </div>
          ))}
          <div>
            <h4 className="mb-3 font-sans text-sm text-on">Say hello</h4>
            <ul className="grid gap-2 text-sm">
              <li>{BRAND.email}</li>
              <li className="whitespace-nowrap">{BRAND.phone}</li>
              <li className="whitespace-nowrap">{BRAND.phone1}</li>
              {/* <li>{BRAND.address}</li> */}
            </ul>
          </div>
        </div>
        <div className="mt-9 flex flex-wrap justify-between gap-3 border-t border-[#2E3B1E] pt-[18px] text-[13px] text-[#A3AD87]">
          <span>© {new Date().getFullYear()} {BRAND.name}</span>
          <span>Gifts made with care.</span>
        </div>
      </div>
    </footer>
  );
}
