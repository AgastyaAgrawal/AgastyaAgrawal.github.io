---
layout: default
permalink: /blog/
title: Blog
description: Notes on mathematics, machine learning, AI alignment and quantum computing, plus ideas on methodology and research.
nav: true
nav_order: 2
---

{% assign total_minutes = 0 %}
{% for p in site.posts %}{% assign m = p.content | number_of_words | divided_by: 180 | plus: 1 %}{% assign total_minutes = total_minutes | plus: m %}{% endfor %}
{% assign all_tags = site.posts | map: "tags" | uniq | sort %}

<section class="cosmos-hero">
  <canvas id="cosmos" aria-hidden="true"></canvas>
  <div class="cosmos-content">
    <p class="eyebrow">The blog of {{ site.first_name }} {{ site.last_name }}</p>
    <h1>{{ site.blog_name }}</h1>
    <p class="cosmos-sub">{{ site.blog_description }}</p>
    <div class="cosmos-actions">
      {% if site.subscribe.buttondown_username %}<a class="btn-glow" href="#subscribe"><i class="fa-solid fa-envelope"></i> Subscribe</a>{% endif %}
      <a class="btn-ghost" href="#posts"><i class="fa-solid fa-book-open"></i> Start reading</a>
      <a class="btn-ghost icon" href="{{ '/feed.xml' | relative_url }}" aria-label="RSS feed"><i class="fa-solid fa-rss"></i></a>
    </div>
    <dl class="cosmos-stats">
      <div><dt>{{ site.posts | size }}</dt><dd>essays</dd></div>
      <div><dt>{{ total_minutes }}</dt><dd>minutes of reading</dd></div>
      <div><dt>{{ all_tags | size }}</dt><dd>topics</dd></div>
    </dl>
  </div>
  <a class="scroll-cue" href="#posts" aria-label="Scroll to posts"><i class="fa-solid fa-chevron-down"></i></a>
</section>

<div class="post blog-index" id="posts">
  <nav class="blog-filter" aria-label="Filter by topic">
    <button class="chip active" data-tag="">all</button>
    {% for tag in all_tags %}<button class="chip" data-tag="{{ tag }}">{{ tag }}</button>{% endfor %}
  </nav>

  <div class="post-grid">
    {% for post in site.posts %}
      {% include post_card.liquid post=post featured=forloop.first %}
    {% endfor %}
  </div>

{% include subscribe.liquid %}

</div>

<script defer src="{{ '/assets/js/blog-art.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
