import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Button, Field, GuestCard, TextInput } from '../../components/ui';

export default function Signup({ trialDays }: { trialDays: number }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        company_name: '',
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        terms: false,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post('/signup', { onFinish: () => reset('password', 'password_confirmation') });
    };

    return (
        <GuestCard title="Start your free trial">
            <Head title="Sign up" />
            <p className="text-sm text-slate-600">Create your company workspace. {trialDays} days free, no card required.</p>
            <form onSubmit={submit} className="space-y-4" noValidate>
                <Field id="company_name" label="Company name" error={errors.company_name}>
                    <TextInput id="company_name" required value={data.company_name} error={errors.company_name} onChange={(e) => setData('company_name', e.target.value)} />
                </Field>
                <Field id="name" label="Your name" error={errors.name}>
                    <TextInput id="name" autoComplete="name" required value={data.name} error={errors.name} onChange={(e) => setData('name', e.target.value)} />
                </Field>
                <Field id="email" label="Work e-mail" error={errors.email}>
                    <TextInput id="email" type="email" autoComplete="username" required value={data.email} error={errors.email} onChange={(e) => setData('email', e.target.value)} />
                </Field>
                <Field id="password" label="Password (12+ characters)" error={errors.password}>
                    <TextInput id="password" type="password" autoComplete="new-password" required value={data.password} error={errors.password} onChange={(e) => setData('password', e.target.value)} />
                </Field>
                <Field id="password_confirmation" label="Confirm password" error={errors.password_confirmation}>
                    <TextInput id="password_confirmation" type="password" autoComplete="new-password" required value={data.password_confirmation} onChange={(e) => setData('password_confirmation', e.target.value)} />
                </Field>
                <label className="flex items-start gap-2 text-sm">
                    <input type="checkbox" className="mt-1" checked={data.terms} onChange={(e) => setData('terms', e.target.checked)} />
                    <span>
                        I agree to the{' '}
                        <a href="/terms" className="text-indigo-700 underline">
                            Terms
                        </a>{' '}
                        and{' '}
                        <a href="/privacy" className="text-indigo-700 underline">
                            Privacy Policy
                        </a>
                    </span>
                </label>
                {errors.terms && <p className="text-sm text-red-700">You must accept the Terms and Privacy Policy.</p>}
                <Button type="submit" disabled={processing} aria-busy={processing}>
                    {processing ? 'Creating workspace…' : 'Create workspace'}
                </Button>
            </form>
            <Link href="/login" className="text-sm text-indigo-700 hover:underline">
                Already have an account? Sign in
            </Link>
        </GuestCard>
    );
}
