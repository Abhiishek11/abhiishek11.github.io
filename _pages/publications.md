---
layout: page
permalink: /publications/
title: Publications
nav: true
nav_order: 2
---

{% if site.data.socials.scholar_userid %}
<a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}">Google Scholar profile</a>
{% endif %}

<div class="publications">
{% bibliography %}
</div>
