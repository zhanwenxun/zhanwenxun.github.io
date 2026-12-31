---
layout: page
title: About Me
---

# About Me

{% include author-bio.html %}

Hi, I'm {{ site.title }}, a Ph.D. student in Computer Science and Technology at the School of Computer and Artificial Intelligence, Jiangxi University of Finance and Economics, China.

My research focuses on deep neural network testing, with particular emphasis on improving the effectiveness and efficiency of testing under limited testing budgets and in scenarios where ground-truth labels are unavailable. I am especially interested in test case selection and prioritization, as well as metamorphic testing for deep learning systems.

Before pursuing my Ph.D., I received my M.Sc. in Data Analytics and Artificial Intelligence from Hong Kong Baptist University and my B.Eng. in Software Engineering from Nanchang Hangkong University. I also gained professional experience in data analytics and higher education.

## Research Interests

<ul>
{% for interest in site.data.academic.interests %}
  <li>{{ interest | escape }}</li>
{% endfor %}
</ul>

{% assign news = site.data.news | sort: "date" | reverse %}
{% if news.size > 0 %}
<section aria-labelledby="news-heading">
  <h2 id="news-heading">News and Updates</h2>
  <div class="news-grid">
    {% for item in news %}
    <div class="news-card" data-reveal>
      <div class="news-meta">
        <time class="news-date" datetime="{{ item.date }}">{{ item.date | date: "%B %-d, %Y" }}</time>
      </div>
      <p>{{ item.text | escape }}</p>
    </div>
    {% endfor %}
  </div>
</section>
{% endif %}

## Publications

{% include publication-list.html %}

{% if site.data.research_projects.size > 0 %}
<section aria-labelledby="projects-heading">
  <h2 id="projects-heading">Research Projects</h2>
  <div class="publications-grid">
    {% for project in site.data.research_projects %}
    <div class="publication-card" data-reveal>
      <div class="publication-info">
        <h3 class="publication-title">{% if project.url %}<a href="{{ project.url | escape }}">{{ project.title | escape }}</a>{% else %}{{ project.title | escape }}{% endif %}</h3>
        <p>{{ project.description | escape }}</p>
      </div>
    </div>
    {% endfor %}
  </div>
</section>
{% endif %}

## Education

{% include timeline.html entries=site.data.academic.education %}

## Professional Experience

{% include timeline.html entries=site.data.academic.experience %}

## Honors &amp; Awards

<ul>
{% for award in site.data.academic.honors %}
  <li><strong>{{ award.title | escape }}</strong>, {{ award.institution | escape }} — {{ award.period | escape }}</li>
{% endfor %}
</ul>
