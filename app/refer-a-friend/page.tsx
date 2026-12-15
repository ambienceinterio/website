import { pageSeo } from '@/config/seo';
import { ReferralForm } from './referral-form';

export const metadata = pageSeo('/refer-a-friend', 'Refer a Friend', 'Introduce a friend planning a home or office interior project in Kerala.');

export default function ReferralPage() {
  return (
    <section className="site-page-intro">
      <div className="container-wide grid items-start gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Project referrals</p>
          <h1 className="heading-lg mt-3">Refer a friend</h1>
          <p className="mt-5 max-w-prose">Know someone planning a home or office interior? With their permission, introduce them to our team. We’ll discuss the project with them and explain any current referral rewards and eligibility to you.</p>
        </div>
        <ReferralForm />
      </div>
    </section>
  );
}
