(function () {
  'use strict';

  var YOUTUBE_CHANNEL_URL = 'https://youtube.com/@muskansansthan9469?si=GLmO8PzLMRsVmxZB';
  var GENERAL_CAMPAIGNS_URL = 'https://muskansewa.org/our-campaigns/';
  var UPI_QR_SRC = '/assets/aistudio/28_WhatsApp-Image-2024-12-09-at-20.40.06_34da41d0_b3eced3f.jpg';

  var CAMPAIGNS = [
    {
      id: 'disabled',
      number: '01',
      tag: 'Child Rehabilitation',
      title: 'Homeless & Mentally Disabled Children',
      shortTitle: 'Mentally Disabled Children',
      summary: 'Food, lodging, education, specialized therapy, and skills training for homeless and mentally disabled children in rural Rajasthan.',
      highlights: [
        'Nutritious meals and safe residential lodging',
        'Special education and individualized therapy',
        'Vocational and daily living skills training'
      ],
      amounts: [
        { value: 300, label: '₹300' },
        { value: 500, label: '₹500' },
        { value: 1000, label: '₹1,000' },
        { value: 2000, label: '₹2,000' },
        { value: 5000, label: '₹5,000' },
        { value: 10000, label: '₹10,000' },
        { value: 20000, label: '₹20,000' },
        { value: 30000, label: '₹30,000' }
      ],
      customAmount: true,
      defaultAmount: 1000,
      donateUrl: 'https://muskansewa.org/help-muskan-sansthan-give-a-better-future-to-homeless-and-mentally-disabled-children-in-rural-areas-of-rajasthan/',
      youtubeUrl: 'https://youtu.be/at-eV57wluI',
      youtubeId: 'at-eV57wluI',
      youtubeNote: 'Watch how Muskan Sansthan supports homeless and mentally disabled children in rural Rajasthan.',
      image: '/assets/aistudio/26_4-1-1024x576_8a5cfca2.png'
    },
    {
      id: 'old-age',
      number: '02',
      tag: 'Elderly Care',
      title: 'Muskan Sansthan Old-Age Home',
      shortTitle: 'Old-Age Home',
      summary: 'Care and dignity for abandoned, widowed, and disabled older residents at Muskan Sansthan’s old-age home.',
      highlights: [
        '₹3,000 covers 1 month of care for one resident',
        '₹30,000 covers 1 full year of care for one resident',
        'Daily meals, medical care, and direct Donate Now options'
      ],
      amounts: [
        { value: 3000, label: '₹3,000', note: '1 month of care for one resident' },
        { value: 30000, label: '₹30,000', note: '1 year of care for one resident' }
      ],
      customAmount: true,
      defaultAmount: 3000,
      donateUrl: 'https://muskansewa.org/help-us-bring-comfort-to-the-forgotten-support-muskan-sansthans-old-age-home/',
      youtubeUrl: 'https://youtu.be/Cx_YUFCIC_0',
      youtubeId: 'Cx_YUFCIC_0',
      youtubeNote: 'Watch the campaign story from Muskan Sansthan’s Old-Age Home.',
      image: '/assets/aistudio/24_6-1-1024x576_f75e8f4b.png'
    },
    {
      id: 'women',
      number: '03',
      tag: 'Women Empowerment',
      title: 'Women’s Skills & Independence',
      shortTitle: 'Women’s Skills',
      summary: 'Vocational training and opportunities for women from rural and underprivileged backgrounds, including tailoring, handicrafts, beauty services, and computer literacy.',
      highlights: [
        'Tailoring and traditional handicraft workshops',
        'Beauty services & computer literacy training',
        'Pathways to financial independence in rural Rajasthan'
      ],
      amounts: [
        { value: 300, label: '₹300' },
        { value: 500, label: '₹500' },
        { value: 1000, label: '₹1,000' },
        { value: 2000, label: '₹2,000' },
        { value: 5000, label: '₹5,000' },
        { value: 10000, label: '₹10,000' },
        { value: 20000, label: '₹20,000' },
        { value: 30000, label: '₹30,000' }
      ],
      customAmount: true,
      defaultAmount: 1000,
      donateUrl: 'https://muskansewa.org/equipping-women-with-the-skills-and-opportunities-they-need-to-lead-independent-lives/',
      youtubeUrl: 'https://youtu.be/2LJjA_tYL7E',
      youtubeId: '2LJjA_tYL7E',
      youtubeNote: 'Watch how vocational skills help rural women build independent livelihoods.',
      image: '/assets/aistudio/03_4_a75d86c4.png'
    },
    {
      id: 'orphans',
      number: '04',
      tag: 'Orphan Support',
      title: 'Orphaned Children’s Education, Shelter & Care',
      shortTitle: 'Orphaned Children',
      summary: 'Safe shelter, schooling, meals, emotional support, tutoring, mentorship, and skill development for orphaned children.',
      highlights: [
        'Safe shelter and daily nutritious meals',
        'Schooling, after-school tutoring, and mentorship',
        'Emotional care and practical skill development'
      ],
      amounts: [
        { value: 300, label: '₹300' },
        { value: 500, label: '₹500' },
        { value: 1000, label: '₹1,000' },
        { value: 2000, label: '₹2,000' },
        { value: 5000, label: '₹5,000' },
        { value: 10000, label: '₹10,000' },
        { value: 20000, label: '₹20,000' },
        { value: 30000, label: '₹30,000' }
      ],
      customAmount: true,
      defaultAmount: 1000,
      donateUrl: 'https://muskansewa.org/helping-orphaned-children-with-education-shelter-and-emotional-support/',
      youtubeUrl: 'https://youtu.be/P_bPYNXIO_w',
      youtubeId: 'P_bPYNXIO_w',
      youtubeNote: 'Watch our campaign film on caring for orphaned children in Dungarpur.',
      image: '/assets/aistudio/25_2-3-1024x576_5f98cd85.png'
    },
    {
      id: 'birthday',
      number: '05',
      tag: 'Birthday Celebration',
      title: 'Birthday Celebration for People in Need',
      shortTitle: 'Birthday Celebration',
      summary: 'A birthday meal and celebration for children, older people, and other people supported by Muskan Sansthan.',
      highlights: [
        '₹2,100: Breakfast with cake',
        '₹5,500: Dal, rice, roti, and cake',
        '₹11,000: Vegetable dish, dal, rice, roti, and cake',
        '₹21,000: Adds a sweet · ₹31,000: Full celebration spread'
      ],
      amounts: [
        { value: 2100, label: '₹2,100', note: 'Breakfast with cake' },
        { value: 5500, label: '₹5,500', note: 'Dal, rice, roti, and cake' },
        { value: 11000, label: '₹11,000', note: 'Vegetable dish, dal, rice, roti, and cake' },
        { value: 21000, label: '₹21,000', note: 'Vegetable dish, dal, rice, roti, cake + sweet' },
        { value: 31000, label: '₹31,000', note: 'Full celebration spread' }
      ],
      customAmount: true,
      defaultAmount: 5500,
      donateUrl: 'https://muskansewa.org/celebrate-your-birthday-by-bringing-joy-to-those-who-need-it-most/',
      youtubeUrl: 'https://youtube.com/shorts/HCDJeup44-0',
      youtubeId: 'HCDJeup44-0',
      youtubeNote: 'Watch joyful birthday celebrations shared with Muskan Sansthan residents.',
      image: '/assets/aistudio/04_3_2378a9d0.png'
    },
    {
      id: 'cows',
      number: '06',
      tag: 'Mahavir Gaushala',
      title: 'Shelter & Care for Abandoned Cows',
      shortTitle: 'Abandoned Cows',
      summary: 'Rescue, shelter, food, and medical care for abandoned cows, including an expansion plan for the goshala.',
      highlights: [
        'Rescue and safe shelter at Mahavir Gaushala',
        'Daily green fodder, clean water, and veterinary care',
        'Supporting the goshala shelter expansion plan'
      ],
      amounts: [
        { value: 300, label: '₹300' },
        { value: 500, label: '₹500' },
        { value: 1000, label: '₹1,000' },
        { value: 2000, label: '₹2,000' },
        { value: 5000, label: '₹5,000' },
        { value: 10000, label: '₹10,000' },
        { value: 20000, label: '₹20,000' },
        { value: 30000, label: '₹30,000' }
      ],
      customAmount: true,
      defaultAmount: 1000,
      donateUrl: 'https://muskansewa.org/save-gau-mata-from-slaughter/',
      youtubeUrl: YOUTUBE_CHANNEL_URL,
      youtubeId: null,
      youtubeNote: 'No campaign-specific video is embedded on the page. Visit the Muskan Sansthan YouTube channel to watch stories from our goshala and initiatives.',
      image: '/assets/aistudio/05_2_cf813faf.png'
    },
    {
      id: 'kanya-puja',
      number: '07',
      tag: 'Navratri Appeal',
      title: 'Kanya Puja',
      shortTitle: 'Kanya Puja',
      summary: 'Navratri Kanya Puja appeal that connects donors to Muskan Sansthan’s orphaned children education, shelter, and care campaign.',
      highlights: [
        'Supports orphaned children through the linked orphan-care campaign',
        'Safe shelter, schooling, meals, and emotional care',
        'Same listed amounts & video from the linked orphan-support appeal'
      ],
      amounts: [
        { value: 300, label: '₹300' },
        { value: 500, label: '₹500' },
        { value: 1000, label: '₹1,000' },
        { value: 2000, label: '₹2,000' },
        { value: 5000, label: '₹5,000' },
        { value: 10000, label: '₹10,000' },
        { value: 20000, label: '₹20,000' },
        { value: 30000, label: '₹30,000' }
      ],
      customAmount: true,
      defaultAmount: 1000,
      donateUrl: 'https://muskansewa.org/helping-orphaned-children-with-education-shelter-and-emotional-support/',
      youtubeUrl: 'https://youtu.be/P_bPYNXIO_w',
      youtubeId: 'P_bPYNXIO_w',
      youtubeNote: 'This Navratri Kanya Puja card connects directly to the Orphaned Children support campaign video and donation page.',
      image: '/assets/aistudio/07_Untitled-2760-x-1440-px-2_c18fdc13.png'
    },
    {
      id: 'memory',
      number: '08',
      tag: 'Memorial Tribute',
      title: 'Donation in Memory of a Loved One',
      shortTitle: 'Memory of a Loved One',
      summary: 'A memorial donation, including a one-time meal for children and residents on a loved one’s death anniversary.',
      highlights: [
        'Provide a respectful one-time meal for children & residents',
        'Honor a loved one’s memory on their death anniversary',
        'Preset tribute amounts ₹1,100, ₹2,100, ₹3,100, or custom'
      ],
      amounts: [
        { value: 1100, label: '₹1,100', note: 'Memorial meal tribute' },
        { value: 2100, label: '₹2,100', note: 'Memorial community meal' },
        { value: 3100, label: '₹3,100', note: 'Full resident meal & care tribute' }
      ],
      customAmount: true,
      defaultAmount: 2100,
      donateUrl: 'https://muskansewa.org/an-appeal-from-the-heart-a-donation-in-memory-of-your-loved-ones/',
      youtubeUrl: 'https://youtu.be/Cx_YUFCIC_0',
      youtubeId: 'Cx_YUFCIC_0',
      youtubeNote: 'Watch residents supported by Muskan Sansthan memorial donations.',
      image: '/assets/aistudio/09_bg_faq_home02-75C349Y_9c34db7b.jpg'
    }
  ];

  function getCampaign(id) {
    if (!id || id === 'general') return CAMPAIGNS[0];
    for (var i = 0; i < CAMPAIGNS.length; i++) {
      if (CAMPAIGNS[i].id === id) return CAMPAIGNS[i];
    }
    return CAMPAIGNS[0];
  }

  function formatInr(n) {
    var num = Number(n);
    if (!isFinite(num) || num <= 0) return '₹0';
    return '₹' + num.toLocaleString('en-IN');
  }

  var state = {
    isOpen: false,
    isGeneralHub: false,
    campaignId: 'orphans',
    selectedAmount: 1000,
    customAmount: '',
    activeTab: 'details', // 'details' | 'video' | 'upi'
    lastTrigger: null
  };

  function getRoot() {
    var root = document.getElementById('muskan-donate-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'muskan-donate-root';
      document.body.appendChild(root);
    }
    return root;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderModal() {
    var root = getRoot();
    if (!state.isOpen) {
      root.innerHTML = '';
      document.documentElement.style.overflow = '';
      return;
    }

    document.documentElement.style.overflow = 'hidden';
    var camp = getCampaign(state.campaignId);
    var activeAmount = state.customAmount ? Number(state.customAmount) : state.selectedAmount;
    var selectedNote = '';
    for (var i = 0; i < camp.amounts.length; i++) {
      if (camp.amounts[i].value === activeAmount && camp.amounts[i].note) {
        selectedNote = camp.amounts[i].note;
      }
    }

    var primaryUrl = state.isGeneralHub ? GENERAL_CAMPAIGNS_URL : camp.donateUrl;
    var primaryLabel = state.isGeneralHub
      ? 'Open All Causes on muskansewa.org ↗'
      : ('Donate ' + (activeAmount > 0 ? formatInr(activeAmount) + ' ' : '') + 'on muskansewa.org ↗');

    var switcherHtml = CAMPAIGNS.map(function (c) {
      var active = c.id === camp.id;
      return (
        '<button type="button" class="ms-chip-btn' + (active ? ' is-active' : '') + '" data-ms-select="' + escapeHtml(c.id) + '" aria-pressed="' + active + '">' +
        '<span class="ms-chip-num">' + escapeHtml(c.number) + '</span>' +
        '<span>' + escapeHtml(c.shortTitle) + '</span>' +
        '</button>'
      );
    }).join('');

    var amountsHtml = camp.amounts.map(function (amt) {
      var isSelected = !state.customAmount && state.selectedAmount === amt.value;
      return (
        '<button type="button" class="ms-amt-btn' + (isSelected ? ' is-selected' : '') + '" data-ms-amount="' + amt.value + '" aria-pressed="' + isSelected + '">' +
        '<span class="ms-amt-val">' + escapeHtml(amt.label) + '</span>' +
        (amt.note ? '<span class="ms-amt-note">' + escapeHtml(amt.note) + '</span>' : '') +
        '</button>'
      );
    }).join('');

    var videoSectionHtml = '';
    if (camp.youtubeId) {
      videoSectionHtml =
        '<div class="ms-video-shell">' +
          '<iframe class="ms-video-iframe" src="https://www.youtube-nocookie.com/embed/' + escapeHtml(camp.youtubeId) + '?rel=0" title="' + escapeHtml(camp.title) + ' campaign video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>' +
        '</div>' +
        '<div class="ms-video-caption">' +
          '<p>' + escapeHtml(camp.youtubeNote) + '</p>' +
          '<a class="ms-link-inline" href="' + escapeHtml(camp.youtubeUrl) + '" target="_blank" rel="noopener noreferrer">Open on YouTube ↗</a>' +
        '</div>';
    } else {
      videoSectionHtml =
        '<div class="ms-video-empty">' +
          '<img src="' + escapeHtml(camp.image) + '" alt="' + escapeHtml(camp.title) + '" class="ms-video-fallback-img" />' +
          '<div class="ms-video-empty-body">' +
            '<span class="ms-eyebrow">Official YouTube Channel</span>' +
            '<h4>' + escapeHtml(camp.title) + '</h4>' +
            '<p>' + escapeHtml(camp.youtubeNote) + '</p>' +
            '<a class="ms-btn-secondary" href="' + escapeHtml(YOUTUBE_CHANNEL_URL) + '" target="_blank" rel="noopener noreferrer">Visit Muskan Sansthan YouTube Channel ↗</a>' +
          '</div>' +
        '</div>';
    }

    var upiSectionHtml =
      '<div class="ms-upi-panel">' +
        '<div class="ms-upi-qr-card">' +
          '<img src="' + UPI_QR_SRC + '" alt="Scan and pay with any UPI app for Muskan Sansthan" class="ms-upi-qr-img" />' +
        '</div>' +
        '<div class="ms-upi-copy">' +
          '<span class="ms-eyebrow">Instant UPI Donation</span>' +
          '<h4>Scan with any UPI app</h4>' +
          '<p>Scan this verified Muskan Sansthan QR code using PhonePe, Google Pay, Paytm, or BHIM to contribute <strong>' + escapeHtml(activeAmount > 0 ? formatInr(activeAmount) : 'any amount') + '</strong> toward <strong>' + escapeHtml(camp.title) + '</strong>.</p>' +
          '<p class="ms-upi-meta">Need 80G tax exemption receipt or assistance? Write to <a href="mailto:donate.muskansansthan@gmail.com">donate.muskansansthan@gmail.com</a>.</p>' +
          '<a class="ms-btn-primary" href="' + escapeHtml(camp.donateUrl) + '" target="_blank" rel="noopener noreferrer">Proceed to Official Campaign Page ↗</a>' +
        '</div>' +
      '</div>';

    var highlightsHtml = camp.highlights.map(function (h) {
      return (
        '<li>' +
          '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-7"></path></svg>' +
          '<span>' + escapeHtml(h) + '</span>' +
        '</li>'
      );
    }).join('');

    root.innerHTML =
      '<div class="ms-modal-backdrop" id="ms-modal-backdrop" role="presentation">' +
        '<div class="ms-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="ms-modal-title" tabindex="-1">' +
          '<div class="ms-modal-top">' +
            '<div class="ms-modal-brand">' +
              '<img src="/assets/aistudio/02_All-Logo-_c59e2188.png" alt="Muskan Sansthan" class="ms-modal-logo" />' +
              '<div>' +
                '<span class="ms-eyebrow">' + escapeHtml(camp.number + ' / ' + camp.tag) + '</span>' +
                '<h3 id="ms-modal-title">' + escapeHtml(camp.title) + '</h3>' +
              '</div>' +
            '</div>' +
            '<button type="button" class="ms-close-btn" id="ms-close-btn" aria-label="Close donation details">' +
              '<svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>' +
            '</button>' +
          '</div>' +

          '<div class="ms-campaign-strip" role="region" aria-label="Switch campaign">' +
            switcherHtml +
          '</div>' +

          '<div class="ms-modal-tabs" role="tablist" aria-label="Donation information views">' +
            '<button type="button" role="tab" aria-selected="' + (state.activeTab === 'details') + '" class="ms-tab-btn' + (state.activeTab === 'details' ? ' is-active' : '') + '" data-ms-tab="details">Campaign &amp; Amounts</button>' +
            '<button type="button" role="tab" aria-selected="' + (state.activeTab === 'video') + '" class="ms-tab-btn' + (state.activeTab === 'video' ? ' is-active' : '') + '" data-ms-tab="video">' + (camp.youtubeId ? 'Watch Campaign Video' : 'YouTube Channel') + '</button>' +
            '<button type="button" role="tab" aria-selected="' + (state.activeTab === 'upi') + '" class="ms-tab-btn' + (state.activeTab === 'upi' ? ' is-active' : '') + '" data-ms-tab="upi">Scan &amp; Pay (UPI QR)</button>' +
          '</div>' +

          '<div class="ms-modal-body">' +
            (state.activeTab === 'details' ? (
              '<div class="ms-details-grid">' +
                '<div class="ms-info-col">' +
                  '<div class="ms-hero-thumb">' +
                    '<img src="' + escapeHtml(camp.image) + '" alt="' + escapeHtml(camp.title) + '" />' +
                    '<button type="button" class="ms-play-overlay" data-ms-tab="video">' +
                      '<span class="ms-play-icon" aria-hidden="true">▶</span>' +
                      '<span>' + (camp.youtubeId ? 'Watch campaign video' : 'Visit YouTube channel') + '</span>' +
                    '</button>' +
                  '</div>' +
                  '<p class="ms-summary">' + escapeHtml(camp.summary) + '</p>' +
                  '<ul class="ms-highlights">' + highlightsHtml + '</ul>' +
                '</div>' +
                '<div class="ms-donate-col">' +
                  '<div class="ms-amount-head">' +
                    '<span class="ms-eyebrow">Choose Contribution</span>' +
                    '<span class="ms-selected-readout">' + (activeAmount > 0 ? formatInr(activeAmount) : 'Custom') + '</span>' +
                  '</div>' +
                  (selectedNote ? '<p class="ms-selected-note">' + escapeHtml(selectedNote) + '</p>' : '') +
                  '<div class="ms-amount-grid">' + amountsHtml + '</div>' +
                  (camp.customAmount ? (
                    '<div class="ms-custom-wrap">' +
                      '<label for="ms-custom-input">Or enter custom amount (₹)</label>' +
                      '<div class="ms-custom-box">' +
                        '<span>₹</span>' +
                        '<input id="ms-custom-input" type="number" min="100" step="100" inputmode="numeric" placeholder="Enter amount e.g. 2500" value="' + escapeHtml(state.customAmount) + '" />' +
                      '</div>' +
                    '</div>'
                  ) : '') +
                  '<div class="ms-action-stack">' +
                    '<a class="ms-btn-primary" href="' + escapeHtml(camp.donateUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml('Donate ' + (activeAmount > 0 ? formatInr(activeAmount) + ' ' : '') + 'on muskansewa.org ↗') + '</a>' +
                    '<div class="ms-action-subrow">' +
                      '<button type="button" class="ms-btn-secondary" data-ms-tab="upi">Pay via UPI QR</button>' +
                      '<a class="ms-btn-ghost" href="' + escapeHtml(camp.youtubeUrl) + '" target="_blank" rel="noopener noreferrer">YouTube Video ↗</a>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
              '</div>'
            ) : state.activeTab === 'video' ? videoSectionHtml : upiSectionHtml) +
          '</div>' +

          '<div class="ms-modal-foot">' +
            '<span>Muskan Sansthan · Dungarpur, Rajasthan · 80G Tax Benefit Eligible</span>' +
            '<a href="' + escapeHtml(primaryUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(primaryLabel) + '</a>' +
          '</div>' +
        '</div>' +
      '</div>';

    bindModalEvents();
  }

  function bindModalEvents() {
    var backdrop = document.getElementById('ms-modal-backdrop');
    var closeBtn = document.getElementById('ms-close-btn');
    var customInput = document.getElementById('ms-custom-input');

    if (closeBtn) {
      closeBtn.addEventListener('click', closeDonate);
      setTimeout(function () {
        if (document.activeElement !== customInput) {
          closeBtn.focus();
        }
      }, 20);
    }

    if (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) closeDonate();
      });
    }

    document.querySelectorAll('[data-ms-select]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextId = btn.getAttribute('data-ms-select');
        var nextCamp = getCampaign(nextId);
        state.isGeneralHub = false;
        state.campaignId = nextCamp.id;
        state.selectedAmount = nextCamp.defaultAmount;
        state.customAmount = '';
        renderModal();
      });
    });

    document.querySelectorAll('[data-ms-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeTab = btn.getAttribute('data-ms-tab') || 'details';
        renderModal();
      });
    });

    document.querySelectorAll('[data-ms-amount]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.selectedAmount = Number(btn.getAttribute('data-ms-amount'));
        state.customAmount = '';
        renderModal();
      });
    });

    if (customInput) {
      customInput.addEventListener('input', function (e) {
        state.customAmount = e.target.value;
        var readout = document.querySelector('.ms-selected-readout');
        var primaryBtn = document.querySelector('.ms-donate-col .ms-btn-primary');
        var val = Number(state.customAmount || state.selectedAmount);
        if (readout) readout.textContent = val > 0 ? formatInr(val) : 'Custom';
        if (primaryBtn) primaryBtn.textContent = 'Donate ' + (val > 0 ? formatInr(val) + ' ' : '') + 'on muskansewa.org ↗';
        document.querySelectorAll('.ms-amt-btn').forEach(function (b) {
          b.classList.remove('is-selected');
          b.setAttribute('aria-pressed', 'false');
        });
      });
    }
  }

  function openDonate(campaignId, options) {
    options = options || {};
    state.lastTrigger = document.activeElement;
    state.isGeneralHub = campaignId === 'general';
    var camp = getCampaign(campaignId);
    state.campaignId = camp.id;
    state.selectedAmount = options.amount || camp.defaultAmount;
    state.customAmount = '';
    state.activeTab = options.tab || 'details';
    state.isOpen = true;
    renderModal();
  }

  function closeDonate() {
    state.isOpen = false;
    renderModal();
    if (state.lastTrigger && typeof state.lastTrigger.focus === 'function') {
      try { state.lastTrigger.focus(); } catch (err) {}
    }
  }

  window.__openMuskanDonate = openDonate;
  window.__closeMuskanDonate = closeDonate;
  window.__MUSKAN_CAMPAIGNS = CAMPAIGNS;

  document.addEventListener('click', function (e) {
    var target = e.target && e.target.closest ? e.target.closest('[data-donate-campaign]') : null;
    if (!target) return;
    e.preventDefault();
    e.stopPropagation();
    var campaignId = target.getAttribute('data-donate-campaign') || 'general';
    var tab = target.getAttribute('data-donate-tab') || 'details';
    var amountAttr = target.getAttribute('data-donate-amount');
    openDonate(campaignId, {
      tab: tab,
      amount: amountAttr ? Number(amountAttr) : undefined
    });
  }, true);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && state.isOpen) {
      closeDonate();
    }
  });
})();
