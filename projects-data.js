/* ===================================================================
   PROJECTS DATA  —  add a new project by adding ONE object to this list.
   Newest first. Both Portfolio.html (top 3) and projects.html (all) read it.
   Fields: id, k (accent: orange|teal|green|blue|purple), group (web|ml|bi),
   title, cat, tags[], summary, points[], stats[[value,label]], facts[[label,value]],
   img (file name in /images, without .png), btn (button label), link
   =================================================================== */
window.PROJECTS = [
  {
    "id": "price-transparency",
    "k": "teal",
    "group": "web",
    "title": "E-Commerce Price Transparency Tool",
    "cat": "Web App \u00b7 Dark Pattern Detection",
    "tags": [
      "Python",
      "Flask",
      "REST APIs"
    ],
    "summary": "A web-based tool that analyzes product prices and detects possible dark patterns on e-commerce websites.",
    "points": [
      "Developed a web-based tool to analyze product prices and detect possible dark patterns in e-commerce websites.",
      "Used APIs to fetch product information and display price insights, through a simple interface for product analysis and price comparison.",
      "Collected, cleaned and validated pricing data, with trend analysis and anomaly detection on historical prices."
    ],
    "stats": [],
    "facts": [
      [
        "Role",
        "Developer"
      ],
      [
        "Focus",
        "Price insights, dark pattern detection"
      ],
      [
        "Tools",
        "Python, Flask, REST APIs, SQL, Pandas"
      ]
    ],
    "img": "price-analysis",
    "btn": "View on GitHub",
    "link": "https://github.com/Basheer013/E-Commerce-Price-Transparency-Tool"
  },
  {
    "id": "image-caption-generator",
    "k": "purple",
    "group": "ml",
    "title": "Image Caption Generator",
    "cat": "AI \u00b7 Computer Vision",
    "tags": [
      "Python",
      "Computer Vision"
    ],
    "summary": "An AI-based system that generates text descriptions for images.",
    "points": [
      "Built an AI-based system that generates descriptive text for input images.",
      "Implemented computer vision techniques in Python to process the images."
    ],
    "stats": [],
    "facts": [
      [
        "Role",
        "Developer"
      ],
      [
        "Focus",
        "Image captioning, computer vision"
      ],
      [
        "Tools",
        "Python, Computer Vision, NLP"
      ]
    ],
    "img": "image-caption-generator",
    "btn": "View on GitHub",
    "link": "https://github.com/Basheer013/Image_Caption_Generator"
  },
  {
    "id": "object-segmentation",
    "k": "blue",
    "group": "ml",
    "title": "Color-and-Size-Based Object Segmentation",
    "cat": "Image Processing \u00b7 Computer Vision",
    "tags": [
      "Python",
      "OpenCV"
    ],
    "summary": "An image-processing system that detects and segments objects based on color and size features.",
    "points": [
      "Developed an image processing system to detect objects based on color and size features.",
      "Used Python libraries for image analysis and object segmentation."
    ],
    "stats": [],
    "facts": [
      [
        "Role",
        "Developer"
      ],
      [
        "Focus",
        "Image processing, segmentation"
      ],
      [
        "Tools",
        "Python, OpenCV, Image Processing"
      ]
    ],
    "img": "object-segmentation",
    "btn": "View on GitHub",
    "link": "https://github.com/Basheer013?tab=repositories"
  },
  {
    "id": "customer-segmentation",
    "k": "green",
    "group": "ml",
    "title": "Customer Segmentation & Predictive Analytics",
    "cat": "Machine Learning \u00b7 Predictive Analytics",
    "tags": [
      "Python",
      "Scikit-learn"
    ],
    "summary": "Exploratory analysis and clustering on customer transaction and demographic data to find high-value segments.",
    "points": [
      "Performed exploratory data analysis on customer transaction and demographic datasets.",
      "Applied clustering techniques to identify high-value customer segments.",
      "Conducted statistical analysis to understand customer behavior patterns.",
      "Built interactive Power BI dashboards to communicate insights to stakeholders."
    ],
    "stats": [],
    "facts": [
      [
        "Role",
        "Data Analyst"
      ],
      [
        "Focus",
        "EDA, clustering, customer behavior"
      ],
      [
        "Tools",
        "Python, SQL, Pandas, NumPy, Scikit-learn, Power BI"
      ]
    ],
    "img": "customer-segmentation",
    "btn": "View on GitHub",
    "link": "https://github.com/Basheer013?tab=repositories"
  },
  {
    "id": "sales-dashboard",
    "k": "orange",
    "group": "bi",
    "title": "Sales Performance Dashboard",
    "cat": "Dashboard \u00b7 Business Intelligence",
    "tags": [
      "Power BI",
      "SQL"
    ],
    "summary": "Sales and customer data turned into KPI dashboards that show revenue trends and performance at a glance.",
    "points": [
      "Analyzed sales and customer datasets to identify revenue trends and performance indicators.",
      "Developed KPI dashboards and business reports in Power BI, with SQL for extraction, aggregation and transformation.",
      "Delivered actionable insights through interactive visualizations."
    ],
    "stats": [],
    "facts": [
      [
        "Role",
        "Data Analyst"
      ],
      [
        "Focus",
        "KPI dashboards, revenue trends"
      ],
      [
        "Tools",
        "Power BI, SQL, Excel"
      ]
    ],
    "img": "sales-dashboard",
    "btn": "View on GitHub",
    "link": "https://github.com/Basheer013?tab=repositories"
  }
];

window.PROJECT_GROUPS = { web: 'Web Apps', ml: 'AI & Machine Learning', bi: 'BI & Dashboards' };

(function(){
  var ARROW = "<svg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4.5 11.5l7-7M5.5 4.5h6v6\"/></svg>";

  function itemHTML(p, i){
    var open = i === 0;
    var pts = p.points.map(function(t){ return '<li>' + t + '</li>'; }).join('');
    var stats = (p.stats && p.stats.length)
      ? '<div class="w-stats">' + p.stats.map(function(s){ return '<div><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join('') + '</div>' : '';
    var facts = p.facts.map(function(f){ return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('');
    var tags = p.tags.map(function(t){ return '<span>' + t + '</span>'; }).join('');
    var num = (i + 1 < 10 ? '0' : '') + (i + 1);
    return '<article class="work-item c-' + p.k + (open ? ' is-open' : '') + '">' +
      '<button type="button" class="work-head" aria-expanded="' + open + '" aria-controls="work-' + p.id + '">' +
        '<span class="w-num">' + num + '</span>' +
        '<span class="w-main"><span class="w-title">' + p.title + '</span><span class="w-cat">' + p.cat + '</span></span>' +
        '<span class="w-tags">' + tags + '</span><span class="w-icon" aria-hidden="true"></span>' +
      '</button>' +
      '<div class="work-body" id="work-' + p.id + '" role="region"><div class="work-inner"><div class="work-grid">' +
        '<div class="w-text"><p class="w-summary">' + p.summary + '</p><ul class="w-points">' + pts + '</ul>' + stats +
          '<div class="w-actions"><a class="w-btn primary" href="' + p.link + '" target="_blank" rel="noopener">' + p.btn + ' ' + ARROW + '</a></div></div>' +
        '<aside class="w-side"><figure class="w-shot"><img src="images/' + p.img + '.png" alt="' + p.title.replace(/&amp;/g,'&') + ' screens" loading="lazy" onerror="this.closest(\'figure\').remove()"></figure>' +
          '<dl class="w-facts">' + facts + '</dl></aside>' +
      '</div></div></div></article>';
  }

  window.renderProjects = function(container, opts){
    opts = opts || {};
    var list = window.PROJECTS.filter(function(p){ return !opts.group || p.group === opts.group; });
    if (opts.limit) list = list.slice(0, opts.limit);
    container.innerHTML = list.map(itemHTML).join('');
  };

  // one-open-at-a-time accordion (event delegation, survives re-render)
  function bindAccordion(container){
    container.addEventListener('click', function(e){
      var head = e.target.closest('.work-head');
      if (!head || !container.contains(head)) return;
      var item = head.parentNode, willOpen = !item.classList.contains('is-open');
      container.querySelectorAll('.work-item').forEach(function(o){
        o.classList.remove('is-open');
        o.querySelector('.work-head').setAttribute('aria-expanded', 'false');
      });
      if (willOpen){ item.classList.add('is-open'); head.setAttribute('aria-expanded', 'true'); }
    });
  }

  document.querySelectorAll('[data-projects]').forEach(function(c){
    bindAccordion(c);
    if (c.hasAttribute('data-limit')) window.renderProjects(c, { limit: parseInt(c.getAttribute('data-limit'), 10) });
  });
  document.querySelectorAll('[data-projects-count]').forEach(function(el){ el.textContent = window.PROJECTS.length; });
})();
