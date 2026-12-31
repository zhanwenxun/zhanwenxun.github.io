---
layout: page
permalink: /hobbies/index.html
title: Beyond Research
description: The provincial-level regions Wenxun Zhan has visited across China, and a little about his personality.
---

# Beyond Research

<section class="beyond-section" aria-labelledby="travel-heading">
  <h2 id="travel-heading">Travel Across China</h2>
  <p>I enjoy exploring different places and discovering new perspectives along the way.</p>
  {% include travel-map.html %}
</section>

{% assign photos = site.data.gallery %}
{% if photos.size > 0 %}
{% capture gallery %}
{% for photo in photos %}
  {% unless photo.image and photo.alt %}{% continue %}{% endunless %}
  {% assign photo_file = site.static_files | where: "path", photo.image | first %}
  {% if photo_file %}
  {% assign thumbnail = site.static_files | where: "path", photo.thumbnail | first %}
  {% assign thumbnail_path = thumbnail.path | default: photo.image %}
  <figure class="image-container">
    <a href="{{ photo.image | relative_url }}" class="image-popup">
      <img src="{{ thumbnail_path | relative_url }}" alt="{{ photo.alt | escape }}" loading="lazy" decoding="async">
    </a>
    {% if photo.caption or photo.location %}
    <figcaption>
      {% if photo.caption %}{{ photo.caption | escape }}{% endif %}
      {% if photo.location %}<span class="photo-location">{{ photo.location | escape }}</span>{% endif %}
    </figcaption>
    {% endif %}
  </figure>
  {% endif %}
{% endfor %}
{% endcapture %}
{% assign gallery = gallery | strip %}
{% if gallery != "" %}
<section class="beyond-section" aria-labelledby="photos-heading">
  <h2 id="photos-heading">Photo Gallery</h2>
  <div class="photo-gallery">{{ gallery }}</div>
</section>
{% endif %}
{% endif %}

{% assign infj = site.data.travel.infj %}
{% assign illustration = site.static_files | where: "path", infj.image | first %}
<section class="beyond-section" aria-labelledby="personality-heading">
  <h2 id="personality-heading">Personality</h2>
  <div class="personality-card">
    <div>
      <strong>INFJ — Advocate</strong>
      <p>My MBTI personality type is INFJ.</p>
      <a href="{{ infj.reference_url | escape }}">INFJ profile on 16Personalities</a>
    </div>
    <div class="personality-art">
      {% if illustration %}
      <img src="{{ infj.image | relative_url }}" alt="{{ infj.alt | escape }}" loading="lazy">
      {% else %}
      <span class="personality-art__placeholder" aria-hidden="true">INFJ</span>
      {% endif %}
    </div>
  </div>
</section>
