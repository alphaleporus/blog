---
layout: default
---

Final-year computer engineering student in Pune. GSoC 2026 contributor with [gprMax](https://alphaleporus.github.io/gsoc-2026-gprmax/). I write here when I've built something and measured it.

<ul class="posts">
{% for post in site.posts %}
  <li>
    <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
    <span class="date">{{ post.date | date: "%-d %B %Y" }}</span>
    {{ post.description }}
  </li>
{% endfor %}
</ul>

[GitHub](https://github.com/alphaleporus) · [LinkedIn](https://www.linkedin.com/in/alphaleporus/) · [X](https://x.com/alphaleporus)
