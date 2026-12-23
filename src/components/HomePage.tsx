import React from 'react';
import { ArrowRight, Bot, Mail, Workflow, FileText, Share2, Sparkles, ShieldCheck, CheckCircle2 } from 'lucide-react';

const toolItems = [
  { title: 'Post Generator', description: 'Create captions, hooks and hashtags for your campaign.', href: '/auto-post', icon: Share2 },
  { title: 'Content Writer', description: 'Write business content with a clear tone and purpose.', href: '/content-writer', icon: FileText },
  { title: 'Support Chatbot', description: 'Answer common customer questions and guide next steps.', href: '/chatbots', icon: Bot },
  { title: 'Automation Builder', description: 'Map repeatable tasks into clear, reviewable workflows.', href: '/automation', icon: Workflow },
];

export const HomePage: React.FC = () => (
  <main className="orken-reference-home">
    <section className="or-hero">
      <div className="or-hero-inner">
        <div className="or-hero-copy">
          <span className="or-eyebrow"><Sparkles size={13}/> ORKENAI LABS · AI WORKSPACE</span>
          <h1>Put AI to work on the tasks that <span>slow your business down.</span></h1>
          <p>Draft customer emails, generate campaign content, and map repeatable workflows — in tools built around one business task at a time.</p>
          <div className="or-actions"><a className="or-primary" href="#or-output">See a real output <ArrowRight size={15}/></a><a className="or-secondary" href="/ai-tools">Browse AI tools</a></div>
          <div className="or-trust"><span>No account required</span><span>Separate tool results</span><span>Human approval stays in control</span></div>
        </div>
        <div className="or-chat-preview">
          <div className="or-chat-top"><span className="or-bot-icon"><Bot size={18}/></span><div><strong>Labs 3.5 Flash</strong><small>Website AI assistant</small></div><span className="or-live">LIVE</span></div>
          <div className="or-user-bubble">How can I follow up with leads faster?</div>
          <div className="or-reply">Open the Email Assistant, give it the lead and opportunity details, and review the follow-up before you decide what happens next.</div>
          <div className="or-chat-tools"><span><Mail size={15}/> Email</span><span><Workflow size={15}/> Workflow</span><span><Bot size={15}/> Chatbots</span></div>
        </div>
      </div>
    </section>

    <section className="or-tools-section">
      <div className="or-section-heading"><div><span className="or-kicker">THE TOOLS</span><h2>One tool for each job you actually do</h2><p>Every tool has its own page and its own result area, so you can focus on one business task at a time.</p></div><a href="/ai-tools">All AI tools <ArrowRight size={14}/></a></div>
      <div className="or-tool-layout">
        <a className="or-feature-tool" href="/email"><span className="or-mini-label"><Mail size={13}/> MOST USED</span><h3>Email Assistant</h3><p>Write outreach, follow-ups and customer replies in a tone that fits the recipient — or paste a long incoming email and get its key points and next steps.</p><div className="or-chips"><span>Write</span><span>Summarize</span><span>Generate .txt</span></div><span className="or-demo-link">Try the demo <ArrowRight size={13}/></span></a>
        <div className="or-tool-list">{toolItems.map(item=>{const Icon=item.icon;return <a href={item.href} className="or-tool-row" key={item.title}><span><Icon size={17}/></span><div><strong>{item.title}</strong><small>{item.description}</small></div><ArrowRight size={14}/></a>})}</div>
      </div>
    </section>

    <section className="or-output-section" id="or-output">
      <div className="or-output-inner"><span className="or-kicker">ACTUAL OUTPUT</span><h2>This is what the tool gives you<br/>back</h2><p className="or-output-intro">Not a description of a feature — the real draft the Email Assistant produced from three fields.</p>
        <div className="or-output-grid"><div className="or-input-preview"><small>YOUR INPUT</small><label>Topic / purpose <b>Follow up after a product demo</b></label><label>Audience <b>A potential customer</b></label><label>Tone <b>Professional</b></label><a href="/email">Generate with AI <Sparkles size={13}/></a></div>
          <div className="or-email-preview"><div className="or-email-head"><span>IT GIVES YOU BACK</span><a href="/email">Open Email Assistant ↗</a></div><div className="or-email-body"><strong>Subject: Following up: AI Tools Demo &amp; Next Steps</strong><p>Dear [Client Name],</p><p>Thank you for taking the time to join our product demonstration on [Date]. It was a pleasure walking you through our platform and discussing how it can support your team's workflows.</p><p>I am following up to see if you have any initial questions or if you would like to review specific areas in more detail. We are happy to provide additional resources or schedule a follow-up discussion at your convenience.</p><p>Thank you again for your time and consideration.</p><small>You review and edit before anything is sent. Nothing leaves this page on its own.</small></div></div>
        </div>
      </div>
    </section>

    <section className="or-process-section"><span className="or-kicker">SIMPLE BY DESIGN</span><h2>A clear path from idea to action</h2><p>Prepare a draft, review it with your team, and decide the next step. Human review stays in control the whole way.</p><div className="or-steps">{[{n:'01',title:'Start with a business task',text:'Pick the task that takes the most time — email, content, or a workflow you repeat.'},{n:'02',title:'Generate and review',text:'The result appears in its own area so you can read it properly before deciding.'},{n:'03',title:'Approve the next step',text:'Copy or download the draft. Live sending continues only when you configure it.'}].map((s,i)=><article key={s.n}><span className={'or-step-number step-'+i}>{s.n}</span><div className="or-step-line"/><h3>{s.title}</h3><p>{s.text}</p></article>)}</div></section>

    <section className="or-capabilities-section"><div><span className="or-kicker">WHAT WE HELP WITH</span><h2>Practical AI for everyday work</h2><p>Focused ways to improve customer communication, content production and repeatable business processes.</p></div><div className="or-capability-grid"><article><strong>Customer experience</strong><p>Website assistants that help visitors find answers and next steps.</p></article><article><strong>Business communication</strong><p>Email drafting, message summaries and clearer customer follow-ups.</p></article><article><strong>Content production</strong><p>Social captions, campaign ideas and business writing drafts.</p></article><article><strong>Workflow planning</strong><p>Process plans with decision points and human approval steps.</p></article></div></section>

    <section className="or-cta"><div><span className="or-kicker">HAVE A BUSINESS USE CASE?</span><h2>Let’s find the right AI use case for your team</h2><p>Tell us the task that takes too much time, or the process you want to standardize. We’ll help you identify a practical starting point.</p></div><a href="/contact">Contact us <ArrowRight size={15}/></a></section>
    <div className="or-safety-note"><ShieldCheck size={15}/> Review AI-generated drafts before sending, publishing or taking action.</div>
  </main>
);
