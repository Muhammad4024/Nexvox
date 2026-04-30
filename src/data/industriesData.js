
export const INDUSTRY_META = [
  { slug: 'ecommerce',   name: 'E-Commerce',         nav_desc: 'Cart recovery & order tracking'  },
  { slug: 'logistics',   name: 'Logistics',           nav_desc: 'Proactive delivery updates'      },
  { slug: 'real-estate', name: 'Real Estate',         nav_desc: 'Lead capture & site visits'      },
  { slug: 'education',   name: 'Education',           nav_desc: 'Admissions & class reminders'    },
  { slug: 'restaurants', name: 'Restaurants',         nav_desc: 'Reservations & feedback'         },
  { slug: 'travel',      name: 'Travel & Hospitality',nav_desc: 'Booking alerts & support'        },
];

export const INDUSTRIES = {

  ecommerce: {
    name: 'E-Commerce',
    tagline: 'WhatsApp for E-Commerce Teams',
    headline: ['Turn abandoned carts into', 'completed orders'],
    headlineGreen: 1,
    sub: 'You spend on ads, customers add to cart, then leave. Your inbox floods with "Where\'s my order?" messages. Nexvox automates cart recovery, real-time order updates, and COD verification — so your team handles edge cases, not the same ten questions on repeat.',
    pains: [
      {
        title: 'Cart abandonment bleeds revenue',
        desc: '70% of shoppers leave without buying. Follow-up emails get a 20% open rate at best — and usually arrive too late, after the customer has already bought from a competitor.',
      },
      {
        title: 'Support drowns in order status queries',
        desc: '"Where\'s my order?" is your most common support ticket. Your team writes the same reply hundreds of times a day, leaving no bandwidth for refunds, damaged items, or real complaints.',
      },
      {
        title: 'COD verification is a manual bottleneck',
        desc: 'Calling every cash-on-delivery customer to confirm delays dispatch. Unconfirmed orders shipped anyway get returned at the door, burning margin on reverse logistics and wasted courier fees.',
      },
    ],
    solutions: [
      {
        title: 'Automated cart recovery',
        desc: 'When a cart is abandoned for 30 minutes, Nexvox automatically sends a WhatsApp with the product image, the customer\'s first name, and a one-click checkout link. Average recovery rate: 3× email.',
      },
      {
        title: 'Order tracking bot',
        desc: 'Customers text "order status" and instantly get the latest update — packed, dispatched, out for delivery, delivered. No agent involved for 80% of order queries.',
      },
      {
        title: 'COD confirmation flow',
        desc: 'Every COD order automatically receives a WhatsApp confirmation request. Customer replies "Yes" and the order dispatches. 99% confirm within 10 minutes. Zero calls needed.',
      },
      {
        title: 'Broadcast campaigns',
        desc: 'Announce flash sales, restock alerts, and new collections to your opted-in customer list. 98% open rate vs 20% for email. Include product images, buttons, and personalised names.',
      },
    ],
    workflow: [
      { step: 'Cart abandoned', desc: 'Customer browses, adds items, leaves — Nexvox detects the abandonment after 30 minutes of inactivity.' },
      { step: 'WhatsApp triggered', desc: 'A personalised message is sent with the exact product image, the customer\'s name, and a one-click link back to their cart.' },
      { step: 'Order placed', desc: 'Customer buys. Real-time status updates are sent at every fulfillment milestone: confirmed, packed, dispatched, out for delivery.' },
      { step: 'COD verified', desc: 'For cash orders: a verification WhatsApp is auto-sent. Customer replies "Confirm." Dispatch is triggered automatically — no phone call made.' },
      { step: 'Feedback collected', desc: 'One hour after delivery, an automated review request and satisfaction rating is sent. Positive responses redirect to Google or Trustpilot.' },
    ],
    stats: [
      { num: 3,   suffix: '×',  label: 'Cart Recovery Rate'  },
      { num: 80,  suffix: '%',  label: 'Query Automation'     },
      { num: 98,  suffix: '%',  label: 'WhatsApp Open Rate'   },
      { num: 99,  suffix: '%',  label: 'COD Confirm Rate'     },
    ],
    ctaHeadline: 'Ready to stop losing sales to abandoned carts?',
    ctaSub: 'Set up your first cart recovery flow in under 30 minutes. No code required.',
  },

  logistics: {
    name: 'Logistics',
    tagline: 'WhatsApp for Logistics & Delivery',
    headline: ['Zero missed deliveries.', 'Zero missed calls.'],
    headlineGreen: 1,
    sub: 'Your customers want to know where their parcel is — every hour, every day. Your team can\'t keep up. Nexvox sends proactive delivery updates, collects digital proof-of-delivery, and coordinates drivers over WhatsApp — fully automated, no extra app required.',
    pains: [
      {
        title: 'Customers flood your helpline',
        desc: '"Where is my package?" is your most common support call. Each one takes 3–5 minutes to handle. Multiply that by hundreds of daily shipments and your team never gets to actual problem solving.',
      },
      {
        title: 'First-attempt delivery failure costs you',
        desc: 'Customers aren\'t home. Drivers show up to empty addresses. Each re-delivery attempt adds cost, delays SLA metrics, and frustrates the customer further — often leading to a return.',
      },
      {
        title: 'Paper POD is slow and creates disputes',
        desc: 'Collecting, scanning, and processing paper proof-of-delivery delays invoice generation by days. Documents get lost, signatures are illegible, and disputes have no clear audit trail.',
      },
    ],
    solutions: [
      {
        title: 'Proactive tracking updates',
        desc: 'Auto-send a WhatsApp at every milestone: order picked up, in transit, out for delivery, arrived nearby, delivered. Customers stop calling because they already know.',
      },
      {
        title: 'Smart re-delivery scheduling',
        desc: 'When a first attempt fails, the bot immediately messages the customer with three available time slots. They pick one in the chat — no phone call, no hold music, no frustration.',
      },
      {
        title: 'Digital POD collection',
        desc: 'Driver photographs the delivered parcel → shares via WhatsApp → customer receives digital confirmation → POD stored instantly with timestamp and GPS. Disputes resolved in seconds.',
      },
      {
        title: 'Driver coordination hub',
        desc: 'Dispatchers send route updates, priority changes, and address corrections to drivers via WhatsApp. No separate fleet app required — your drivers already use WhatsApp daily.',
      },
    ],
    workflow: [
      { step: 'Order dispatched', desc: 'Customer auto-notified via WhatsApp with dispatch confirmation, tracking link, and estimated delivery window.' },
      { step: 'Out for delivery', desc: 'Morning-of WhatsApp sent with real-time ETA. Customer can confirm they\'ll be home or request a safe-place drop-off.' },
      { step: 'First attempt fails', desc: 'Bot messages the customer immediately with three rescheduling options. Customer picks a new slot in chat — re-delivery booked in under 2 minutes.' },
      { step: 'Delivery confirmed', desc: 'Driver shares delivery photo via WhatsApp. Customer gets a digital receipt. POD is stored automatically with full metadata.' },
      { step: 'Rating collected', desc: 'A short satisfaction rating is auto-sent 1 hour after delivery. Low scores escalate immediately to a human agent.' },
    ],
    stats: [
      { num: 40,  suffix: '%',  label: 'Fewer Inbound Calls'     },
      { num: 35,  suffix: '%',  label: 'Fewer Failed Deliveries'  },
      { num: 95,  suffix: '%',  label: 'Digital POD Rate'         },
      { num: 2,   suffix: '×',  label: 'Faster Issue Resolution'  },
    ],
    ctaHeadline: 'Ready to cut "Where\'s my parcel?" calls by 40%?',
    ctaSub: 'Connect your logistics system and start sending proactive updates in hours.',
  },

  'real-estate': {
    name: 'Real Estate',
    tagline: 'WhatsApp for Real Estate Teams',
    headline: ['Never lose a lead to', 'slow response again'],
    headlineGreen: 1,
    sub: 'Property buyers contact 3–5 agents at the same time. The first to respond wins the deal. Nexvox replies to every WhatsApp inquiry within seconds — qualifying budget and timeline, sharing matching listings, and booking site visits — while your agents sleep.',
    pains: [
      {
        title: 'Leads go cold in minutes',
        desc: 'A 5-minute delay in response is enough to lose a buyer to a competitor. Manual follow-up via phone calls is slow and inconsistent — especially on evenings and weekends when most serious buyers are browsing.',
      },
      {
        title: 'Site visit scheduling wastes hours',
        desc: 'Phone tag, missed calls, rescheduling — your agents spend more time arranging visits than conducting them. Every failed coordination attempt is a potential deal slipping away.',
      },
      {
        title: 'Sharing properties manually doesn\'t scale',
        desc: 'Forwarding property images and details one-by-one over WhatsApp is inconsistent, slow, and unprofessional. High-quality leads expect an immediate, well-presented response.',
      },
    ],
    solutions: [
      {
        title: 'Instant lead response bot',
        desc: 'Every WhatsApp inquiry receives a personalised, professional response within seconds — even at 2 AM on a Sunday. Budget, preferred location, and move-in timeline are automatically captured before an agent needs to intervene.',
      },
      {
        title: 'Property catalog sharing',
        desc: 'Based on the lead\'s stated preferences, Nexvox immediately sends curated listings as WhatsApp cards — complete with photos, floor plans, price, and key specs. No agent effort required.',
      },
      {
        title: 'Site visit booking in chat',
        desc: 'Leads book site visits directly within the WhatsApp conversation using an integrated calendar. Automated confirmations and reminders (24h + 1h before) are sent to both the lead and the assigned agent.',
      },
      {
        title: 'Lead nurturing sequences',
        desc: 'Leads who aren\'t ready to visit yet receive weekly WhatsApp updates with new matching listings, price drop alerts, and area market insights — keeping your agency top of mind until they\'re ready.',
      },
    ],
    workflow: [
      { step: 'Lead messages on WhatsApp', desc: '"I\'m looking for a 2BHK near the metro" — Nexvox responds within seconds with a professional greeting and qualification questions.' },
      { step: 'Lead qualified automatically', desc: 'Bot captures budget range, preferred area, BHK requirement, and move-in timeline. Agent is briefed instantly with a complete lead summary.' },
      { step: 'Listings sent as cards', desc: 'Three matching properties are sent with high-quality images, price, floor plan, and a "Book a Visit" button — all within the same WhatsApp thread.' },
      { step: 'Site visit booked in chat', desc: 'Lead picks a visit slot from the calendar link. Both the lead and the assigned agent receive confirmation and reminder messages automatically.' },
      { step: 'Post-visit follow-up', desc: 'Agent follows up in the same WhatsApp thread. Unvisited leads continue to receive relevant new listings until they buy, rent, or opt out.' },
    ],
    stats: [
      { num: 2,   suffix: '×',  label: 'More Qualified Leads'    },
      { num: 5,   suffix: 'm',  label: 'Avg Response Time'        },
      { num: 60,  suffix: '%',  label: 'More Site Visits Booked'  },
      { num: 45,  suffix: '%',  label: 'Faster Deal Closure'      },
    ],
    ctaHeadline: 'Ready to respond to every lead in under 5 minutes?',
    ctaSub: 'Plug in your WhatsApp number and start qualifying leads automatically today.',
  },

  education: {
    name: 'Education',
    tagline: 'WhatsApp for Educational Institutions',
    headline: ['From first inquiry to', 'graduation — automated'],
    headlineGreen: 1,
    sub: 'Your admissions team answers the same 20 questions all day. Classes go under-attended because email reminders don\'t cut through. Fee collection is slow and uncomfortable. Nexvox automates every student touchpoint from first inquiry to enrollment and beyond.',
    pains: [
      {
        title: 'Admission teams buried in repetitive queries',
        desc: 'Course fees, eligibility criteria, application deadlines, required documents — your staff answers the same questions hundreds of times a day instead of focusing on high-potential applicants who need actual guidance.',
      },
      {
        title: 'Low attendance despite high enrollment',
        desc: 'Students enroll and then forget their schedule. Email reminders sit unread. Classes run at half capacity while you\'ve paid for the instructor, the room, and the overhead — with no way to recoup it.',
      },
      {
        title: 'Fee collection is slow and awkward',
        desc: 'Calling students and parents to chase payments is time-consuming for staff and uncomfortable for everyone. Delayed collections disrupt cash flow and require escalation that damages relationships.',
      },
    ],
    solutions: [
      {
        title: 'Admission chatbot',
        desc: 'Handles 70% of admission queries automatically — course details, eligibility, fee structure, deadlines, and document checklists — 24 hours a day, 7 days a week, with instant responses that never miss a prospective student.',
      },
      {
        title: 'Class reminders & attendance',
        desc: 'Auto-send class reminders with batch details, timing, room number, and teacher name. Students confirm attendance in chat. Parents receive immediate alerts when their child is marked absent.',
      },
      {
        title: 'Fee collection with payment links',
        desc: 'Personalised fee reminders with direct payment links are sent 7, 3, and 1 day before the due date. Each message escalates in urgency — from a gentle nudge to a clear deadline — without a single phone call.',
      },
      {
        title: 'Parent communication hub',
        desc: 'Broadcast test results, event notices, exam schedules, and school circulars to all parents or targeted batches via WhatsApp. Full delivery tracking so you know who received every message.',
      },
    ],
    workflow: [
      { step: 'Prospective student inquires', desc: '"What courses do you offer?" — bot responds instantly with a course catalog, fee structure, and next batch start date.' },
      { step: 'Guided to enrollment', desc: 'Qualified applicants receive the application form link and a document checklist. Follow-up reminders are sent if the form sits incomplete for 48 hours.' },
      { step: 'Enrollment confirmed', desc: 'Welcome WhatsApp sent with full batch schedule, teacher introduction, and first class details. Parent is simultaneously notified.' },
      { step: 'Ongoing class reminders', desc: 'Weekly schedule auto-sent every Sunday. Day-of reminder sent 1 hour before each session. Absence alerts go to parents immediately.' },
      { step: 'Fee collection', desc: 'Personalised fee reminder sent at 7 days, 3 days, and 1 day before the due date — each with a one-tap UPI or card payment link embedded.' },
    ],
    stats: [
      { num: 70,  suffix: '%',  label: 'Query Automation'       },
      { num: 91,  suffix: '%',  label: 'Class Attendance Rate'  },
      { num: 3,   suffix: '×',  label: 'Faster Enrollment'      },
      { num: 95,  suffix: '%',  label: 'Fee Collection Rate'    },
    ],
    ctaHeadline: 'Ready to automate admissions and fill every class?',
    ctaSub: 'Set up your admission bot in a day. No coding, no IT team required.',
  },

  restaurants: {
    name: 'Restaurants',
    tagline: 'WhatsApp for Restaurants & F&B',
    headline: ['Full tables, zero phone calls,', 'happier guests'],
    headlineGreen: 1,
    sub: 'Your phone rings constantly during peak hours — and staff can\'t serve guests and take bookings at the same time. No-shows cost real money. Feedback disappears into the air. Nexvox handles reservations, reminders, menu sharing, and reviews automatically.',
    pains: [
      {
        title: 'Phone reservations create peak-hour chaos',
        desc: 'Staff can\'t serve guests and manage bookings simultaneously. Reservations get scribbled on paper and lost. Guests call back to confirm, call again to cancel — and your team spends the whole shift on the phone instead of on the floor.',
      },
      {
        title: 'No-shows kill your evening',
        desc: 'A table for 4 that doesn\'t show up is revenue gone. Without automated confirmations, no-show rates run at 20–30% on weekends. Last-minute walk-ins rarely fill the gap in time.',
      },
      {
        title: 'Feedback is nearly impossible to collect',
        desc: 'Review request emails get a 5% open rate. Verbal feedback at the table is forgotten by the time staff log it. You\'re flying blind on why regulars stop coming back.',
      },
    ],
    solutions: [
      {
        title: 'WhatsApp reservation bot',
        desc: 'Guests book tables 24/7 by messaging your WhatsApp number — including while your restaurant is closed. The bot confirms availability, captures party size and special requests, and logs the reservation instantly.',
      },
      {
        title: 'Automated confirmation & reminders',
        desc: 'Instant booking confirmation is sent the moment a table is reserved. A reminder goes out the day before and again one hour before — guests confirm or cancel in one tap. No-shows drop 25%.',
      },
      {
        title: 'Digital menu sharing',
        desc: 'When a guest books or asks "what\'s on the menu?", Nexvox sends your full menu with photos, prices, and today\'s specials instantly — consistent every time, with no staff effort.',
      },
      {
        title: 'Post-visit feedback',
        desc: 'A short satisfaction check is auto-sent one hour after the estimated meal end time. Glowing responses are redirected to Google or Zomato. Issues are escalated to the manager before they become public reviews.',
      },
    ],
    workflow: [
      { step: 'Guest books via WhatsApp', desc: '"Table for 4, Saturday at 8 PM" — bot checks live availability and confirms or offers the nearest alternative in under 5 seconds.' },
      { step: 'Confirmation sent instantly', desc: 'Guest receives booking confirmation with your address, parking information, and a one-tap cancel option if plans change.' },
      { step: 'Reminder sequence runs', desc: 'Day-before reminder with confirm/cancel option is sent. Hour-before reminder follows. Cancellations free the table for walk-ins automatically.' },
      { step: 'Menu shared on arrival', desc: 'Digital menu sent when requested. Daily specials broadcast pushed to all booked guests 30 minutes before they arrive.' },
      { step: 'Feedback collected post-visit', desc: 'Review prompt sent 1 hour after estimated bill time. Positive → Google/Zomato redirect. Negative → immediate manager escalation.' },
    ],
    stats: [
      { num: 25,  suffix: '%',  label: 'No-show Reduction'       },
      { num: 80,  suffix: '%',  label: 'Fewer Reservation Calls'  },
      { num: 4,   suffix: '/5', label: 'Avg Satisfaction Score'   },
      { num: 2,   suffix: '×',  label: 'Online Review Volume'     },
    ],
    ctaHeadline: 'Ready to fill every table without the phone chaos?',
    ctaSub: 'Go live with WhatsApp reservations in under an hour. No tech skills needed.',
  },

  travel: {
    name: 'Travel & Hospitality',
    tagline: 'WhatsApp for Travel & Hospitality',
    headline: ['Delight travellers at every', 'step of their journey'],
    headlineGreen: 1,
    sub: 'Travel is full of anxiety moments — booking confirmation, packing reminders, delays, check-in. Your customers want instant updates on the channel they already trust. Nexvox delivers proactive WhatsApp communication at every stage of the journey, from booking to return.',
    pains: [
      {
        title: 'Disruptions trigger support avalanches',
        desc: 'A single flight delay generates hundreds of simultaneous inbound calls. Your team can\'t scale fast enough. By the time everyone is reached, customers have already missed connections, tweeted complaints, and churned permanently.',
      },
      {
        title: 'Confirmation emails go to spam',
        desc: 'Customers worry their booking didn\'t go through. They call to verify — wasting agent time on a question that should never need a human. Every unnecessary call raises your cost-per-booking.',
      },
      {
        title: 'Post-trip engagement is zero',
        desc: 'You invest in acquiring a customer, deliver a great experience, and then lose them forever. No automated follow-up means no reviews, no loyalty, and no repeat bookings — even from customers who loved the trip.',
      },
    ],
    solutions: [
      {
        title: 'Proactive disruption alerts',
        desc: 'Flight delayed? Hotel overbooked? Transfer running late? Every affected traveller is notified on WhatsApp within 60 seconds — with the updated detail and rebooking options included — before a single call comes in.',
      },
      {
        title: 'Itinerary & document delivery',
        desc: 'Booking confirmations, hotel vouchers, e-tickets, visa document checklists, and full PDF itineraries are sent instantly via WhatsApp — no app download or account login required.',
      },
      {
        title: 'Journey touchpoint messages',
        desc: 'Online check-in reminder 48 hours before departure. Weather and packing tips on the morning of travel. Hotel arrival instructions when they land. Each message is timed and personalised automatically.',
      },
      {
        title: 'Post-trip loyalty sequences',
        desc: 'Review request sent 24 hours after return. Loyalty points update followed by a personalised offer based on their destination history — sent at the moment they\'re most likely to book again.',
      },
    ],
    workflow: [
      { step: 'Booking confirmed', desc: 'Instant WhatsApp with full booking summary, PDF itinerary, and a pre-trip checklist. Customer anxiety eliminated before it starts.' },
      { step: '48h before departure', desc: 'Online check-in reminder with a direct link, baggage allowance breakdown, and airport-specific tip for their departure city.' },
      { step: 'Day of travel', desc: 'Real-time alerts for any flight changes, gate updates, or delays — sent proactively so customers never need to call or check an app.' },
      { step: 'On arrival', desc: 'Hotel voucher and directions sent automatically. Local recommendations, emergency contacts, and concierge WhatsApp number provided.' },
      { step: 'Post-trip', desc: 'Review request sent 24h after return. Loyalty points updated. Personalised next-trip offer sent within the week while the memory is fresh.' },
    ],
    stats: [
      { num: 100, suffix: '%',  label: 'Disruption Reach'       },
      { num: 55,  suffix: '%',  label: 'Fewer Support Calls'    },
      { num: 49,  suffix: '',   label: '/5 Customer Satisfaction', display: '4.9/5' },
      { num: 3,   suffix: '×',  label: 'Repeat Booking Rate'    },
    ],
    ctaHeadline: 'Ready to reach every traveller before they need to call you?',
    ctaSub: 'Set up proactive journey messaging in a day. Works with any booking system.',
  },
};
