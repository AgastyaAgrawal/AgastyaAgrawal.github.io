---
layout: default
permalink: /blog/
title: Blog
description: Notes on mathematics, machine learning, AI alignment and quantum computing, plus ideas on methodology and research.
nav: true
nav_order: 2
---

<div class="post blog-index">
  <header class="blog-hero">
    <h1>{{ site.blog_name }}</h1>
    <p>{{ site.blog_description }}</p>
    <div class="blog-hero-links">
      {% if site.subscribe.buttondown_username %}<a href="#subscribe"><i class="fa-solid fa-envelope"></i> Subscribe</a>{% endif %}
      <a href="{{ '/feed.xml' | relative_url }}"><i class="fa-solid fa-rss"></i> RSS</a>
      <span>{{ site.posts | size }} posts</span>
    </div>
  </header>

{% assign all_tags = site.posts | map: "tags" | uniq | sort %}

  <nav class="blog-filter">
    <button class="chip active" data-tag="">all</button>
    {% for tag in all_tags %}
      <button class="chip" data-tag="{{ tag }}">{{ tag }}</button>
    {% endfor %}
  </nav>

{% assign by_year = site.posts | group_by_exp: "p", "p.date | date: '%Y'" %}
{% for year in by_year %}

  <section class="blog-year">
    <h2 class="blog-year-label">{{ year.name }}</h2>
    {% for post in year.items %}
      {% assign read_time = post.content | number_of_words | divided_by: 180 | plus: 1 %}
      <a class="blog-card" href="{{ post.redirect | default: post.url | relative_url }}" data-tags="{{ post.tags | join: ' ' }}">
        <time datetime="{{ post.date | date_to_xmlschema }}">
          <span class="day">{{ post.date | date: '%d' }}</span>
          <span class="month">{{ post.date | date: '%b' }}</span>
        </time>
        <div class="blog-card-body">
          <h3>{{ post.title }}</h3>
          <p>{{ post.description }}</p>
          <div class="blog-card-meta">
            <span><i class="fa-regular fa-clock"></i> {{ read_time }} min</span>
            {% for tag in post.tags %}<span class="tag">#{{ tag }}</span>{% endfor %}
          </div>
        </div>
      </a>
    {% endfor %}
  </section>
  {% endfor %}

{% include subscribe.liquid %}

</div>

<script>
  document.querySelectorAll(".blog-filter .chip").forEach((chip) =>
    chip.addEventListener("click", () => {
      document.querySelectorAll(".blog-filter .chip").forEach((c) => c.classList.toggle("active", c === chip));
      const tag = chip.dataset.tag;
      document.querySelectorAll(".blog-card").forEach((card) => {
        card.hidden = tag && !card.dataset.tags.split(" ").includes(tag);
      });
      document.querySelectorAll(".blog-year").forEach((s) => {
        s.hidden = !s.querySelector(".blog-card:not([hidden])");
      });
    })
  );
</script>
