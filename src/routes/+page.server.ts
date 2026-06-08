import type { Actions } from './$types';
import { fail } from '@sveltejs/kit';

export const actions = {
	registerInitialAdmin: async ({ cookies, request }) => {
		let error = false;
		const data = await request.formData();
		const email = data.get('email') as string;
		const username = data.get('username') as string;
		const password = data.get('password') as string;

		const errors: Record<string, string[]> = {};

		if (!email) {
			errors.email = [...(errors.email ?? []), 'Email is required'];
		} else if (!email.includes('@')) {
			errors.email = [...(errors.email ?? []), 'Invalid email format'];
		}

		if (!username) {
			errors.username = [...(errors.username ?? []), 'Username is required'];
		} else if (username.length < 3) {
			errors.username = [...(errors.username ?? []), 'Username must be at least 3 characters'];
		}

		if (!password) {
			errors.password = [...(errors.password ?? []), 'Password is required'];
		} else {
			if (password.length < 8) {
				errors.password = [...(errors.password ?? []), 'Password must be at least 8 characters'];
			}
			if (!/[A-Z]/.test(password)) {
				errors.password = [
					...(errors.password ?? []),
					'Password must contain an uppercase character'
				];
			}
			if (!/[0-9]/.test(password)) {
				errors.password = [...(errors.password ?? []), 'Password must contain a number'];
			}
		}

		if (Object.keys(errors).length > 0) {
			return fail(400, { errors });
		}

		return { success: true };
	}
} satisfies Actions;
