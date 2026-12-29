<template>
  <div>
    <header class="wrap"><a href="/" class="home"><Logo /></a></header>
    <main class="wrap"><slot /></main>
    <Pie />
  </div>
</template>

<style scoped>
header { padding-block: 18px; }
.home { display: inline-block; }
.home img { width: 96px; }
main { padding-block: 16px 64px; }
main > :deep(*) { max-width: 680px; }
main :deep(h1) { margin-bottom: 16px; font-size: clamp(30px, 6vw, 52px); }
main :deep(h2) { margin: 36px 0 10px; font-size: 21px; line-height: 1.2; }
main :deep(p + p) { margin-top: 12px; }
main :deep(li) { margin: 8px 0 8px 20px; list-style: disc; }
main :deep(ol li) { list-style: decimal; }
</style>
