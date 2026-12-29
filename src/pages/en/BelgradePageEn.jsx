import PageLayout, { PageSection, TextLink } from "../PageLayout";

export default function BelgradePageEn() {
  return (
    <PageLayout
      title="Pool Lessons in Belgrade"
      lead="Private lessons and small-group training with Đorđe Pecelj, head coach of the Serbian national team, for beginners, recreational and competitive players."
    >
      <PageSection title="Who the lessons are for">
        <p>
          Pecelj Pool School is a pool and billiards school based in Belgrade that welcomes students of all levels. The program
          is always adapted to what you already know and what you want to achieve: learning the
          basics, playing better with friends, or preparing for tournaments.
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>complete beginners with no prior experience</li>
          <li>recreational players who want to improve their technique</li>
          <li>advanced and competitive players</li>
        </ul>
        <p>
          If you're just starting out, read what you learn in the first lessons on the{" "}
          <TextLink href="/en/pool-for-beginners">Pool for beginners</TextLink> page.
        </p>
      </PageSection>

      <PageSection title="What a training session looks like">
        <p>
          Sessions are one-on-one or in small groups, with progress tracked throughout. In our pool
          lessons we cover:
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>solid fundamentals: stance, holding the cue and the bridge</li>
          <li>shot technique and cue ball control</li>
          <li>tactics and game planning</li>
          <li>mental approach and conduct at the table</li>
          <li>game and match analysis</li>
        </ul>
        <p>
          The school also offers match analysis: send a recording of your game and get a detailed
          analysis with advice on what to improve.
        </p>
      </PageSection>

      <PageSection title="Who runs the training">
        <p>
          The school was founded by Đorđe Pecelj, long-time head coach of the Serbian national
          team, with more than 30 years of experience in pool, first as a player and then as a
          coach. Pool is a family tradition: Aleksa Pecelj is the European U23 Champion and a
          medalist at the European Championships.
        </p>
      </PageSection>

      <PageSection title="How to book a lesson">
        <p>
          Fill in the form below or call us at +381 69 2454 527. We'll get back to you to agree on
          the time and place. You'll find answers to the most common questions about price,
          equipment and course length on the <TextLink href="/en/faq">FAQ</TextLink> page.
        </p>
        <p>
          Live in Novi Sad? See{" "}
          <TextLink href="/en/pool-lessons-novi-sad">pool lessons in Novi Sad</TextLink>.
        </p>
      </PageSection>
    </PageLayout>
  );
}
