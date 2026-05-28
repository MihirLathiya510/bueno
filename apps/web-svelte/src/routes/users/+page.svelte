<script lang="ts">
  import type { PageData } from "./$types";
  let { data }: { data: PageData } = $props();
</script>

<h1>users</h1>

{#if data.users.length === 0}
  <p>no users yet</p>
{:else}
  <ul>
    {#each data.users as u (u.id)}
      <li>{u.name} ({u.email})</li>
    {/each}
  </ul>
{/if}
