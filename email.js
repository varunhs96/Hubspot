import { Resend } from "resend";
import dotenv from "dotenv";

dotenv.config();

const resend = new Resend(process.env.RESEND_API_KEY);

const emails = [
  {
    to: "viral.patel@anakinai.com",
    subject: "Scaling Enterprise GTM with Predictable Revenue Intelligence",
    body: `<p>Hi Viral,</p>
           <p>

I’ve been following your work in building strategic alliances and scaling distribution in the Energy — especially your focus on market expansion and financial planning.

At Anakin, we help enterprise sales teams drive predictable revenue growth by turning fragmented market data into actionable intelligence and automated outreach. For sectors like energy — where distributor networks, partnerships, and primary/secondary market insights are critical — we enable leadership teams to identify high-value accounts, optimize go-to-market strategies, and unlock hidden revenue pockets.

Given your experience in strategy and new product planning, I believe there could be strong alignment in exploring how AI-led revenue intelligence can support your next phase of expansion.

Would you be open to a brief 15-minute conversation next week?

Best regards,
Varun Pratap Singh
Anakin
https://www.anakin.company/
</p>
`
           
  },
  {
    to: "kotharitosh@gmail.com",
    subject: "Sharper Positioning for Enterprise GTM Teams",
    body: `<p>Hi Tosh,</p>
           <p>

I was impressed by how you built structured GTM visibility at Avataar — especially integrating multi-channel acquisition with real-time HubSpot deal tracking. Leaders who care about revenue precision usually hit the same wall: incomplete competitive and pricing visibility during enterprise deals.

At Anakin, we operate as a Competitive Intelligence Engine — delivering comprehensive pricing and product data (including the hardest-to-access sources) so revenue teams can position sharper and protect margins during negotiations.

Given your experience aligning marketing, sales, and forecasting, I’d love to explore whether deeper competitive visibility could further strengthen enterprise win rates.

Open to a quick 15-minute exchange next week?

Best,
Varun Pratap Singh
Anakin
https://www.anakin.company/
</p>
`
  },
  {
    to: "viral.sensehawk@gmail.com",
    subject: "Stronger Pricing Visibility During Enterprise Deals",
    body: `<p>Hi Viral,</p>
           <p>

Across enterprise sales teams, we consistently see one gap: incomplete visibility into competitor pricing and product positioning during live deals — which quietly erodes margins.

Anakin operates as a Competitive Intelligence Engine, delivering comprehensive pricing and product data — including the hardest-to-access sources — so revenue teams negotiate sharper and protect deal value.

If competitive visibility is even a minor bottleneck in your sales process, happy to share what we’re seeing across the market.

Open to a quick 15-minute conversation?

Best,
Varun Pratap Singh
Anakin
https://www.anakin.company/
</p>
`
  }
];

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function sendEmails() {
  for (const email of emails) {
    try{
    await resend.emails.send({
      from: "Varun <onboarding@resend.dev>",
      to: email.to,
      reply_to: "varun.thakur.9670@gmail.com",
      bcc:"245333805@bcc.na2.hubspot.com",
      subject: email.subject,
      html: email.body
    });

    console.log(`Sent to ${email.to}`);
     await sleep(600); // wait 600ms before next send

    } catch (error) {
      console.error("Error sending:", error);
    }
  }
}

sendEmails();