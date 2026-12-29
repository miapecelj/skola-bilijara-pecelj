import PageLayout, { PageSection, TextLink } from "../PageLayout";

export default function NoviSadPageEn() {
  return (
    <PageLayout
      title="Pool Lessons in Novi Sad"
      lead="Pool training in Novi Sad with Đorđe Pecelj, head coach of the Serbian national team, for beginners and advanced players."
    >
      <PageSection title="Training in Novi Sad">
        <p>
          Pecelj Pool School is based in Belgrade, but also organizes training sessions and
          workshops in Novi Sad. We agree on the time and place with you, so just mention in the
          form that you'd like lessons in Novi Sad.
        </p>
        <p>
          Lessons are one-on-one or in small groups, and the program is adapted to your level: from
          your very first shots to preparing for tournaments.
        </p>
      </PageSection>

      <PageSection title="What you'll learn">
        <ul className="list-disc pl-6 space-y-1">
          <li>solid fundamentals: stance, holding the cue and the bridge</li>
          <li>shot technique and cue ball control</li>
          <li>tactics and game planning</li>
          <li>mental approach and conduct at the table</li>
        </ul>
        <p>
          If you're a beginner, read more about the first lessons on the{" "}
          <TextLink href="/en/pool-for-beginners">Pool for beginners</TextLink> page.
        </p>
      </PageSection>

      <PageSection title="Remote game analysis">
        <p>
          Between sessions, or if you can't come in person, you can send a recording of your game
          or match and get a detailed analysis with advice.
        </p>
      </PageSection>

      <PageSection title="Who runs the training">
        <p>
          Đorđe Pecelj, the school's founder and long-time head coach of the Serbian national team,
          has more than 30 years of experience in pool. Read more about the school on the{" "}
          <TextLink href="/en">home page</TextLink>, and find answers to common questions on the{" "}
          <TextLink href="/en/faq">FAQ</TextLink> page.
        </p>
      </PageSection>
    </PageLayout>
  );
}
