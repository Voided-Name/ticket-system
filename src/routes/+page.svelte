<script lang="typescript">
	import { enhance } from '$app/forms';

	let form = $state({
		email: '',
		username: '',
		password: ''
	});

	let formErrors = $state<Record<string, string[]>>({});
	let canContinue = $derived(form.email !== '' && form.username !== '' && form.password !== '');
</script>

<main class="flex min-h-screen w-full items-center justify-center bg-ghost">
	<form
		class="flex flex-col items-center rounded-sm p-5"
		method="POST"
		action="?/registerInitialAdmin"
	>
		<h1 class="text-lg font-bold text-brand-slate">Setup Wizard</h1>
		<div class="flex w-xs flex-col">
			<span>Email</span>
			<input
				type="email"
				class="rounded-lg border-stone-300 transition-all duration-300 outline-none focus:ring-olive-300"
				bind:value={form.email}
			/>
		</div>
		<div class="flex w-xs flex-col">
			<span>Username</span>
			<input
				type="text"
				class="rounded-lg border-stone-300 transition-all duration-300 outline-none focus:ring-olive-300"
				bind:value={form.username}
			/>
		</div>
		<div class="flex w-xs flex-col">
			<span>Password</span>
			<input
				type="password"
				class="rounded-lg border-stone-300 transition-all duration-300 outline-none focus:ring-olive-300"
				bind:value={form.password}
			/>
		</div>
		<button
			type="submit"
			class="m-3 w-xs rounded-sm bg-olive-700 p-3 text-lg font-bold text-ghost transition-all duration-300"
			class:hover:cursor-pointer={canContinue}
			class:hover:bg-olive-gray={canContinue}
			class:opacity-60={!canContinue}
			class:cursor-not-allowed={!canContinue}
			disabled={!canContinue}>Continue</button
		>
	</form>
</main>
