// Every tool on the site comes from this list. To add a tool, add an entry here:
// it gets a row on the home page and its own page at /tools/<slug>.

export type Section = {
  heading: string
  body?: string[]
  code?: { lang: string; source: string; caption?: string }
  list?: string[]
}

export type Tool = {
  slug: string
  name: string
  /** One line: what it is, in plain words. */
  tagline: string
  /** Who it helps and what Indian need it covers. */
  forIndia: string
  stack: string
  category: string
  /** True when the source code is public. Not every tool is open source. */
  openSource: boolean
  /** For example 'MIT' or 'Proprietary'. */
  license: string
  version?: string
  install: { label: string; command: string }
  links: { label: string; href: string }[]
  features: { title: string; text: string }[]
  sections: Section[]
}

export const GITHUB_ORG = 'https://github.com/indiafirstlab'

export const tools: Tool[] = [
  {
    slug: 'laravel-rust-razorpay',
    name: 'Razorpay for Laravel for Rust',
    tagline:
      'Take payments through Razorpay in a Laravel for Rust app: UPI, cards, netbanking, subscriptions and payment links.',
    forIndia:
      'Razorpay is how most Indian businesses take payments online. This create gets a Rust app to its first paid order in a few lines.',
    stack: 'Rust',
    category: 'Payments',
    openSource: true,
    license: 'MIT',
    version: '0.1.0',
    install: { label: 'Add the crate', command: 'cargo add laravel-rust-razorpay' },
    links: [
      { label: 'Source on GitHub', href: 'https://github.com/indiafirstlab/laravel-rust-razorpay' },
      { label: 'API docs on docs.rs', href: 'https://docs.rs/laravel-rust-razorpay/latest/razorpay/' },
    ],
    features: [
      {
        title: 'API client',
        text: 'Inject<Razorpay> for orders, payments, refunds, customers, payment links, plans and subscriptions.',
      },
      {
        title: 'Checkout',
        text: 'A ready-made payment page, or a razorpay::button partial for your own pages. The callback route verifies each payment for you.',
      },
      {
        title: 'Webhooks',
        text: 'A route that checks X-Razorpay-Signature and dispatches typed events such as OrderPaid, RefundProcessed and SubscriptionCharged.',
      },
      {
        title: 'Signature helpers',
        text: 'For payments, subscriptions, payment links and webhooks, all compared in constant time.',
      },
      {
        title: 'Key check',
        text: 'cargo run -- razorpay:check tells you whether your keys work before a customer finds out.',
      },
      {
        title: 'Runs without keys',
        text: 'With no keys set, the app starts normally and payments stay off. Good for local development, CI and self-hosted installs.',
      },
    ],
    sections: [
      {
        heading: 'Set it up',
        body: ['Register the service provider in src/app.rs:'],
        code: {
          lang: 'rust',
          source: `use laravel::prelude::*;

Application::configure()
    .with_providers(|providers| {
        providers.add(razorpay::RazorpayServiceProvider);
    })`,
        },
      },
      {
        heading: 'Add your keys',
        body: [
          'Find them in the Razorpay Dashboard under Account & Settings, then API Keys. The key secret never reaches the browser.',
        ],
        code: {
          lang: 'ini',
          source: `RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxxxxxx

# Turns on the webhook route.
RAZORPAY_WEBHOOK_SECRET=

# Where Checkout sends the customer afterwards.
RAZORPAY_SUCCESS_URL=/orders/thanks
RAZORPAY_FAILURE_URL=/cart`,
        },
      },
      {
        heading: 'Take a payment',
        body: ['Create an order on the server, then return its Checkout page.'],
        code: {
          lang: 'rust',
          caption: 'Amounts are in paise: 49900 is ₹499.00.',
          source: `use laravel::prelude::*;
use laravel::view::View;
use razorpay::{CreateOrder, Razorpay};

pub async fn pay(razorpay: Inject<Razorpay>, user: Authenticated<User>) -> laravel::Result<View> {
    let order = razorpay
        .orders()
        .create(CreateOrder::inr(49900).receipt("order-1234"))
        .await?;

    Ok(razorpay
        .checkout(&order)
        .description("Pro plan, 1 year")
        .customer_name(&user.name)
        .customer_email(&user.email)
        .view())
}`,
        },
      },
      {
        heading: 'Fulfil orders from webhooks',
        body: [
          'The browser can close before the callback runs, so fulfil orders from the OrderPaid webhook too. Razorpay may deliver a webhook more than once: key your listeners on event_id.',
        ],
        code: {
          lang: 'rust',
          source: `use laravel::event::{Event, listener};
use razorpay::events::OrderPaid;

#[listener]
pub async fn fulfil(event: Event<OrderPaid>) -> laravel::Result<()> {
    let receipt = event.order.receipt.as_deref();
    // Fulfil the order, once...
    Ok(())
}`,
        },
      },
      {
        heading: 'Subscriptions and payment links',
        body: [
          'Create monthly plans and subscriptions, pause and resume them, or send an invoice as a payment link by SMS and email.',
        ],
        code: {
          lang: 'rust',
          source: `let plan = razorpay.plans().create(CreatePlan::monthly("Pro", 49900)).await?;

let subscription = razorpay
    .subscriptions()
    .create(CreateSubscription::new(&plan.id, 12))
    .await?;

let link = razorpay
    .payment_links()
    .create(CreatePaymentLink::inr(100000).description("Invoice #42"))
    .await?;`,
        },
      },
      {
        heading: 'Test without real money',
        body: [
          'Every request goes through Laravel’s HTTP client, so client::fake() intercepts it in your tests. Sign test webhooks with razorpay::signature::sign.',
        ],
      },
    ],
  },
]

export const findTool = (slug: string) => tools.find((t) => t.slug === slug)
