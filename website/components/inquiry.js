const email = 'zhaoyuworkmail@163.com';

const copy = {
  zh: {
    title: '需求征集',
    intro: '如果你正在规划一个湿实验或实验室自动化项目，欢迎告诉我们想完成的任务和遇到的困难。我们会评估需求，并通过你留下的联系方式回复可行方案。',
    reply: '联系邮箱',
    organization: '单位',
    contact: '联系方式',
    contactHint: '邮箱、电话或微信',
    request: '需求说明',
    requestHint: '例如现有实验流程、希望自动化的环节或需要考虑的设备条件',
    prepare: '打开邮件草稿',
    copy: '复制需求内容',
    hint: '请在邮件应用中确认发送。也可以复制内容，使用网页邮箱发送。',
    subject: 'ChemClaw 需求征集',
    prepared: '请在邮件应用中确认内容并发送。',
    copied: '需求内容已复制，可粘贴到邮件中发送。',
    select: '已选中需求内容，请手动复制并发送。',
    message: '邮件正文'
  },
  en: {
    title: 'Share your lab needs',
    intro: 'Planning a wet-lab experiment or a lab automation project? Tell us what you want to do and where you need help. We will review your requirements and contact you with a feasible approach.',
    reply: 'Contact email',
    organization: 'Organization',
    contact: 'Contact details',
    contactHint: 'Email, phone, or messaging ID',
    request: 'What do you need?',
    requestHint: 'Describe the workflow, what you would like to automate, or any equipment constraints.',
    prepare: 'Open email draft',
    copy: 'Copy request',
    hint: 'Send the draft from your email app. You can also copy the request and send it using webmail.',
    subject: 'ChemClaw project inquiry',
    prepared: 'Review the draft in your email app and send it when ready.',
    copied: 'Request copied. Paste it into an email to send it.',
    select: 'The request text is selected. Copy it and send it by email.',
    message: 'Email body'
  }
};

export function renderInquiry(lang) {
  const t = copy[lang];
  return `<section class="research-section inquiry-section" id="inquiries" aria-labelledby="inquiry-title">
    <div class="container inquiry-grid">
      <div class="inquiry-intro">
        <h2 class="h-section" id="inquiry-title">${t.title}</h2>
        <p class="research-lead">${t.intro}</p>
        <p class="inquiry-email"><strong>${t.reply}</strong><a class="link-editorial" href="mailto:${email}">${email}</a></p>
      </div>
      <form class="inquiry-form" data-inquiry-form action="mailto:${email}" method="post" enctype="text/plain">
        <div class="inquiry-fields">
          <label>${t.organization}<input type="text" name="organization" autocomplete="organization" required></label>
          <label>${t.contact}<input type="text" name="contact" placeholder="${t.contactHint}" required></label>
        </div>
        <label>${t.request}<textarea name="request" rows="5" placeholder="${t.requestHint}" required></textarea></label>
        <div class="research-actions">
          <button type="submit" class="btn btn-primary" aria-describedby="inquiry-hint">${t.prepare}</button>
          <button type="button" class="btn btn-outline" data-copy-inquiry hidden>${t.copy}</button>
        </div>
        <p class="inquiry-hint" id="inquiry-hint">${t.hint}</p>
        <p class="inquiry-status" role="status" data-inquiry-status></p>
        <label data-inquiry-fallback hidden>${t.message}<textarea rows="5" readonly></textarea></label>
      </form>
    </div>
  </section>`;
}

export function mountInquiry(form, lang) {
  const t = copy[lang];
  const { organization, contact, request } = form.elements;
  const status = form.querySelector('[data-inquiry-status]');
  const fallback = form.querySelector('[data-inquiry-fallback]');
  const preview = fallback.querySelector('textarea');
  const copyButton = form.querySelector('[data-copy-inquiry]');
  const fields = [organization, contact, request];

  function compose() {
    for (const field of fields) field.value = field.value.trim();
    if (!form.reportValidity()) return null;
    return [
      t.organization,
      organization.value,
      '',
      t.contact,
      contact.value,
      '',
      t.request,
      request.value
    ].join('\n').replace(/\r\n?|\n/g, '\r\n');
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const body = compose();
    if (body === null) return;
    const link = document.createElement('a');
    link.href = `mailto:${email}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = t.prepared;
    link.click();
  });

  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    const body = compose();
    if (body === null) return;
    try {
      await navigator.clipboard.writeText(body);
      status.textContent = t.copied;
    } catch {
      preview.value = body;
      fallback.hidden = false;
      preview.focus();
      preview.select();
      status.textContent = t.select;
    }
  });
  form.addEventListener('input', () => {
    status.textContent = '';
    fallback.hidden = true;
  });
}
