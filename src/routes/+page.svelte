<script lang="ts">
	import { enhance } from '$app/forms';

	let form = $state({
		email: '',
		username: '',
		password: ''
	});

	let formErrors = $state<Record<string, string[]>>({});
	let canContinue = $derived(form.email !== '' && form.username !== '' && form.password !== '');
	let emailErr = $state(false);
	let usernameErr = $state(false);
	let passwordErr = $state(false);

	const liftErrBorder = (errIndicator: string) => {
		if (errIndicator == 'email') {
			emailErr = false;
		} else if (errIndicator == 'username') {
			usernameErr = false;
		} else if (errIndicator == 'password') {
			passwordErr = false;
		}
	};

	$inspect(formErrors, emailErr, usernameErr, passwordErr);
</script>

<main class="flex min-h-screen w-full items-center justify-center bg-ghost">
	<form
		class="flex flex-col items-center rounded-sm p-5"
		method="POST"
		action="?/registerInitialAdmin"
		use:enhance={() => {
			return async ({ result }) => {
				if (result.type === 'failure') {
					formErrors = result.data?.errors as Record<string, string[]>;

					if (formErrors.email) {
						emailErr = true;
					}
					if (formErrors.username) {
						usernameErr = true;
					}
					if (formErrors.password) {
						passwordErr = true;
					}
				} else {
					formErrors = {};
				}
			};
		}}
	>
		<h1 class="text-lg font-bold text-brand-slate">Setup Wizard</h1>
		<div class="flex w-xs flex-col">
			<span>Email</span>
			<input
				type="email"
				name="email"
				class="rounded-lg transition-all duration-300 outline-none focus:ring-olive-300"
				onfocus={() => liftErrBorder('email')}
				class:border-stone-300={!emailErr}
				class:border-red-700={emailErr}
				bind:value={form.email}
			/>
		</div>
		<div class="flex w-xs flex-col">
			<span>Username</span>
			<input
				type="text"
				name="username"
				class="rounded-lg transition-all duration-300 outline-none focus:ring-olive-300"
				onfocus={() => liftErrBorder('username')}
				class:border-stone-300={!usernameErr}
				class:border-red-700={usernameErr}
				bind:value={form.username}
			/>
		</div>
		<div class="flex w-xs flex-col">
			<span>Password</span>
			<input
				type="password"
				name="password"
				class="rounded-lg transition-all duration-300 outline-none focus:ring-olive-300"
				onfocus={() => liftErrBorder('password')}
				class:border-stone-300={!passwordErr}
				class:border-red-700={passwordErr}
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
