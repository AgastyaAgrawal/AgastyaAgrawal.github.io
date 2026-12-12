---
layout: default
permalink: /blog/
title: Blog
description: Notes on mathematics, machine learning, AI alignment and quantum computing, plus ideas on methodology and research.
nav: true
nav_order: 2
---

{% assign all_tags = site.posts | map: "tags" | uniq | sort %}

<div class="post journal">
  <header class="journal-head">
    <div>
      <h1>{{ site.blog_name }}</h1>
      <p class="journal-sub">{{ site.blog_description }}</p>
      <p class="journal-links">
        <span>Essays by {{ site.first_name }} {{ site.last_name }}</span>
        {% if site.subscribe.buttondown_username %}<a href="#subscribe">Subscribe</a>{% endif %}
        <a href="{{ '/feed.xml' | relative_url }}">RSS</a>
      </p>
    </div>
    <figure class="sunrise">{% include art/sunrise.svg %}</figure>
  </header>

  <nav class="journal-filter" aria-label="Filter by topic">
    <button class="active" data-tag="">All</button>
    {% for tag in all_tags %}<button data-tag="{{ tag }}">{{ tag | replace: '-', ' ' }}</button>{% endfor %}
  </nav>

{% assign by_year = site.posts | group_by_exp: "p", "p.date | date: '%Y'" %}
{% for year in by_year %}

  <section class="journal-year">
    <h2>{{ year.name }}</h2>
    {% for post in year.items %}
      {% include entry.liquid post=post %}
    {% endfor %}
  </section>
  {% endfor %}

{% include subscribe.liquid %}

</div>

<script>
  document.querySelectorAll(".journal-filter button").forEach((b) =>
    b.addEventListener("click", () => {
      document.querySelectorAll(".journal-filter button").forEach((x) => x.classList.toggle("active", x === b));
      document.querySelectorAll(".journal .entry").forEach((e) => (e.hidden = b.dataset.tag && !e.dataset.tags.split(" ").includes(b.dataset.tag)));
      document.querySelectorAll(".journal-year").forEach((s) => (s.hidden = !s.querySelector(".entry:not([hidden])")));
    })
  );
</script>
