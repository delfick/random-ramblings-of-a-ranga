<style lang="scss">
  .banner {
    :global(p) {
      padding: 2em;
      background: #4aff4aa1;
      font-size: 2em;
    }
  }
</style>

<script lang="ts">
  import { marked } from 'marked'

  interface Props {
    source: string
  }

  let { source }: Props = $props()
</script>

<div class="banner">
  {@html marked(source)}
</div>
