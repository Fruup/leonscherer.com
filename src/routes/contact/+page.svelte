<script lang="ts">
	import InputField from '#lib/components/InputField.svelte'
	import Page from '#lib/components/Page.svelte'
	import { onMount } from 'svelte'

	const storageKey = 'contactForm'

	let mail = $state('')
	let message = $state('')
	let status = $state<{ kind: 'success' | 'error'; text: string } | null>(null)
	let sending = $state(false)

	// keep drafts around when navigating away
	onMount(() => {
		const stored = localStorage.getItem(storageKey)
		if (stored) {
			const parsed = JSON.parse(stored)
			mail = parsed.mail ?? ''
			message = parsed.message ?? ''
		}

		return () => localStorage.setItem(storageKey, JSON.stringify({ mail, message }))
	})

	const onsubmit = async (e: SubmitEvent) => {
		e.preventDefault()
		const form = e.currentTarget as HTMLFormElement

		if (!message.trim()) {
			status = { kind: 'error', text: 'Do not send empty messages please.' }
			return
		}

		sending = true
		status = null

		try {
			const res = await fetch(form.action, {
				method: form.method,
				headers: { Accept: 'application/json' },
				body: new FormData(form),
			})
			if (!res.ok) throw new Error(res.statusText)

			status = { kind: 'success', text: 'Thank you for the message!' }
			message = ''
		} catch {
			status = { kind: 'error', text: 'Something went wrong… please try again.' }
		} finally {
			sending = false
		}
	}
</script>

<svelte:head>
	<title>Contact · Leon Scherer</title>
</svelte:head>

<Page
	narrow
	eyebrow="Contact"
	title="Say hello"
	intro="Questions, collaborations, cover art for a track — drop me a message and I'll get back to you."
>
	<form name="contact" action="https://formspree.io/f/mknqadwl" method="post" {onsubmit}>
		<InputField label="E-Mail" name="e-mail" type="email" autocomplete="email" bind:value={mail} />
		<InputField label="Message" name="message" rows={6} bind:value={message} />

		<div class="actions">
			{#if status}
				<p class="status {status.kind}" role="status">{status.text}</p>
			{/if}

			<button type="submit" disabled={sending}>
				{sending ? 'Sending…' : 'Send message'}
			</button>
		</div>
	</form>
</Page>

<style>
	form {
		display: grid;
		gap: 1rem;
		padding: clamp(1.25rem, 4vw, 2rem);
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: flex-end;
		gap: 1rem;
	}

	button {
		padding: 0.8rem 1.5rem;
		border-radius: 999px;
		font-weight: 700;
		color: var(--on-accent);
		background: var(--accent);
		box-shadow:
			0 6px 16px -6px color-mix(in oklab, var(--accent) 70%, transparent),
			inset 0 1px 0 rgb(255 255 255 / 0.35);
		transition:
			transform 150ms var(--ease-out),
			background-color 150ms ease;

		&:hover {
			background: var(--accent-hover);
			transform: translateY(-1px);
		}

		&:active {
			transform: translateY(0);
		}

		&:disabled {
			opacity: 0.6;
			cursor: progress;
		}
	}

	.status {
		margin: 0 auto 0 0;
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.95rem;
		font-weight: 600;

		&::before {
			content: '';
			width: 0.55rem;
			height: 0.55rem;
			border-radius: 999px;
			background: currentColor;
		}

		&.success {
			color: var(--success);
		}

		&.error {
			color: var(--danger);
		}
	}
</style>
