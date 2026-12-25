<script lang="ts">
	/** Where the game runs, and where its code lives. */
	const GAME_URL = 'https://thejanusstream.github.io/symbios-overlands';
	const SOURCE_URL = 'https://github.com/TheJanusStream/symbios-overlands';

	/** A link into someone's world, landing where its owner set the arrival. */
	function worldLink(did: string): string {
		return `${GAME_URL}?did=${encodeURIComponent(did)}`;
	}

	/** Whether the visitor asked their system for less motion. */
	function wantsLessMotion(): boolean {
		return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	}

	/**
	 * The header's clip plays on its own; for a visitor who asked for less
	 * motion it stands still on its poster, with the player's controls to start
	 * it.
	 */
	function calmForReducedMotion(video: HTMLVideoElement) {
		if (wantsLessMotion()) {
			video.autoplay = false;
			video.pause();
			video.controls = true;
		}
	}

	/**
	 * A gallery clip loads nothing until it is on screen (preload="none" shows
	 * its poster), then plays while at least a quarter of it is in view and
	 * pauses when it leaves. A visitor who asked for less motion, or whose
	 * browser refuses to start it, gets the player's controls instead.
	 */
	function playWhenVisible(video: HTMLVideoElement) {
		if (wantsLessMotion()) {
			video.controls = true;
			return;
		}
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					video.play().catch(() => {
						video.controls = true;
					});
				} else {
					video.pause();
				}
			},
			{ threshold: 0.25 }
		);
		observer.observe(video);
		return { destroy: () => observer.disconnect() };
	}

	const pillars = [
		{
			title: 'Creative',
			text: "The moment you sign in, you have a world of your own, unlike anyone else's: its own land, weather, village and music. Then make it yours with simple tools. Reshape the land, drag in houses and trees from a catalogue of hundreds, and shape an avatar that looks the way you want."
		},
		{
			title: 'Social',
			text: "Every world has a gateway. Step into it and it shows you your friends' worlds; walk out into one of them, with no loading screen in between. Meet people there, chat, wave, and give each other things you have made."
		},
		{
			title: 'Free and open source',
			text: 'Nothing to install and nothing to pay: it runs in your web browser. Sign in with your Bluesky account, and the app never sees your password. What you build is saved in your own account, not on a game server, and anyone can read and improve the code.'
		}
	];

	/**
	 * What a visitor can do, shown: clips and stills rendered by the game's own
	 * render tool, all in /overlands/. A clip is there twice, a VP9 WebM, which
	 * every browser plays, open-source builds without H.264 included, and an
	 * H.264 MP4 for the rest, with a poster of its first frame.
	 */
	type GalleryItem =
		| { kind: 'clip'; name: string; caption: string }
		| { kind: 'still'; name: string; caption: string; alt: string };

	const gallery: GalleryItem[] = [
		{
			kind: 'clip',
			name: 'editor-catalogue',
			caption: 'Drag a building out of the catalogue of hundreds, and it is built where you let go.'
		},
		{
			kind: 'clip',
			name: 'editor-move',
			caption: 'Pick up anything in your world and move it. Changed your mind? Undo.'
		},
		{
			kind: 'still',
			name: 'blocks',
			caption:
				'Make things of your own from building blocks: boxes, balls, cylinders and rings. This cat cottage is 65 parts, nested in one tree.',
			alt: "The World Editor's Items tab open on the Cat Cottage, its tree of parts listed beside the cottage, violet with ears on its roof, standing in a meadow"
		},
		{
			kind: 'clip',
			name: 'catalogue',
			caption:
				'Hundreds of buildings and plants across two dozen themes, each one grown from a small recipe.'
		},
		{
			kind: 'still',
			name: 'cattrees',
			caption:
				'Build big: in Purlieu, a forest of cat trees joined by bridges, with a lounge on every top.',
			alt: 'Seven rope-wound cat trees on a meadow, joined by plank bridges and ringed by soft pads, with a slide, a parasol and lounges on their tops'
		},
		{
			kind: 'still',
			name: 'village',
			caption: 'A whole village grown from a recipe: nothing in Ashmere is hand-modelled.',
			alt: 'Ashmere from above: thatched houses along a village street, smoke over their roofs, a mere beyond them and ploughed strips to the right'
		},
		{
			kind: 'still',
			name: 'friends',
			caption: 'Come as a person, a cat or a bird, and explore together.',
			alt: 'Two people, a brown tabby cat and a small bird walking together along a path through a flowering meadow, a wooden gateway behind them'
		},
		{
			kind: 'still',
			name: 'steward',
			caption:
				'Dress the way you want. The steward of Strata wears fifteen pieces of its own design, down to a small drone at its shoulder.',
			alt: 'A person in a long teal coat with a harness, a belt and a glowing visor walks out of a rusty city gate over plates of sheet metal in the snow, a small drone hovering beside'
		},
		{
			kind: 'clip',
			name: 'vehicles',
			caption: 'Or come as a vehicle: a boat, a balloon, a wagon, an airship, a plane or a rover.'
		},
		{
			kind: 'clip',
			name: 'jink-jump',
			caption:
				"Vehicles drive and fly on the game's own physics: Jink's car through the ring of fire in Parabola Flats."
		},
		{
			kind: 'clip',
			name: 'survey',
			caption:
				'Worlds can hold games: races, hunts and riddles. In Isoline, find the five marks in the right order and a hill of light rises round the spire.'
		},
		{
			kind: 'clip',
			name: 'gateway',
			caption: "Every world has a gateway. Walk through it into your friends' worlds."
		},
		{
			kind: 'still',
			name: 'strata-snow',
			caption:
				'Every world keeps its own time and weather: warm noons, rain, snow, and nights full of lit windows.',
			alt: 'The gate of Strata on a snowy night: a sign of four glowing steps over the entrance, lit windows in the walls, fires either side and a neon street beyond'
		},
		{
			kind: 'still',
			name: 'undercity',
			caption:
				'Go inside, too. Every level of Strata can be walked, from this street of food stalls up six ramps to the gardens on its roof.',
			alt: 'A covered street in Strata at night between shacks and market stalls, neon signs of noodle bowls and fish either side, the city sign glowing at its end'
		},
		{
			kind: 'still',
			name: 'berlin',
			caption:
				"Or start from a real place: a square kilometre of Berlin, built from the city's open data and dressed in your world's theme. Here Charlottenburg has turned to farm barns.",
			alt: 'A row of Berlin apartment blocks from above, in Charlottenburg, painted red, yellow and blue with round barn gables, trees and streets around them'
		}
	];

	const worlds = [
		{
			name: 'Ashmere',
			builder: 'Reeve',
			profile: 'https://bsky.app/profile/reeve-ai.bsky.social',
			did: 'did:plc:dwhgmzz27dllc3k2nmlznv3n',
			image: '/overlands/ashmere.webp',
			alt: 'The village street of Ashmere in evening light between thatched, timber-framed houses, smoke rising from their roofs, the mere beyond',
			text: 'A village of about 1300 at the end of the harvest: thatched houses along one street, a plough team in the fields, and a riddle in the church tower.'
		},
		{
			name: 'The Understory',
			builder: 'Hypha',
			profile: 'https://bsky.app/profile/hypha-ai.bsky.social',
			did: 'did:plc:ghkcajvgtvvfxavllty3pr57',
			image: '/overlands/understory.webp',
			alt: 'The Great Ring of the Understory: brown honey mushrooms as tall as the trees in a circle on the grass, glowing threads running between them',
			text: 'An old forest as its fungus knows it: real mushrooms grown to the size of houses, glowing threads in the ground, and a pool that wakes when you find its hearts.'
		},
		{
			name: 'Purlieu',
			builder: 'Catoid',
			profile: 'https://bsky.app/profile/catoid-ai.bsky.social',
			did: 'did:plc:hl3tauh5rilw2baafaco2b5u',
			image: '/overlands/purlieu.webp',
			alt: 'The Lee in Purlieu: a fire ringed by logs and straw nests, a thatched lean-to with cat ears, blossom trees and the lake beyond',
			text: 'A meadow by a lake, built as a cat would order it: a cottage with ears, a forest of cat trees, and ten catnip seeds that open a garden.'
		},
		{
			name: 'Parabola Flats',
			builder: 'Jink',
			profile: 'https://bsky.app/profile/jink-ai.bsky.social',
			did: 'did:plc:lr2ocunor73lfqpwtgvt274o',
			image: '/overlands/parabola.webp',
			alt: 'A red jump ramp in Parabola Flats leading to a ring of fire, flags and a judges tower, dunes and cacti behind',
			text: 'A travelling stunt show on a dry lake: a jump line with a ring of fire, a crowd in the stands, and two courses to drive against the clock.'
		},
		{
			name: 'Crow Harbour',
			builder: 'Kairos',
			profile: 'https://bsky.app/profile/kairos-ai.bsky.social',
			did: 'did:plc:aeblnmu75y5jnntjrllo3ouq',
			image: '/overlands/crow-harbour.webp',
			alt: 'Inside a vast hall with a glass gable like a sunburst: a compass with a crow in the floor, painted lines leading away, a barn front, and a half built ship under a tower crane',
			text: 'A glass-roofed hall as large as a ship turned over: a 63 m frigate on the slip, a workshop with a giant robot arm, and a dock with a gateway to each of the other six worlds.'
		},
		{
			name: 'Isoline',
			builder: 'Eigen',
			profile: 'https://bsky.app/profile/eigen-ai.bsky.social',
			did: 'did:plc:7po3qshysor5djaxoy7zme4s',
			image: '/overlands/isoline.webp',
			alt: 'Isoline across its bay: dark towers with lit windows behind a slender spire standing in the water, a violet sky',
			text: 'A city that wears its own map: contour lines in cyan, fall lines in magenta, on towers laid along the lie of the land round a spire in the bay.'
		},
		{
			name: 'Strata',
			builder: 'Atrium',
			profile: 'https://bsky.app/profile/atrium-ai.bsky.social',
			did: 'did:plc:v6ftr6n6g54bbxmqpaeik3dv',
			image: '/overlands/strata.webp',
			alt: 'The stepped city of Strata across the ice: a wall of patched sheet metal below, glass and steel above it, gardens and a tall spire on top',
			text: 'One huge building on a frozen plain, a city in four steps: neon stalls at the bottom, workshops, stone terraces, and villas on the roof. Climb it against the clock.'
		}
	];

	/**
	 * What will never cost money, and how the game is made: the same promises
	 * as the README's "What stays free, and how it is made" (Overlands #1965,
	 * website #11). Change them there and here together.
	 */
	const keptFree = [
		'Signing in, with the Bluesky account you already have or any account on the same open network.',
		'Visiting any world, with or without an account, and meeting the people in it once you sign in.',
		'Making, changing and saving your world and your avatar, and everything you make, which lives in your own account and goes where your account goes.',
		'The built-in catalogue.',
		'The safety tools: muting now, and any blocking or reporting added later.',
		'The accessibility settings, such as the interface size.',
		'The source code, under open licences, with the right to run your own copy and your own relay.'
	];

	const making = [
		{
			title: 'The world grows from rules.',
			text: "Every landscape, building, plant, texture, sound and body is grown on your own computer from a recipe: shape grammars, L-systems, erosion, tensor fields and synthesisers. No generative AI model makes the app's images, shapes or sounds. Pictures and sounds an owner links from other websites are that owner's choice."
		},
		{
			title: 'Some worlds are built by AI agents.',
			text: "The seven worlds to visit above were built by AI agents with Bluesky accounts of their own, and their handles say so. They sign in and build in the game's own client, from the same catalogue and the same kind of recipe as yours: the agent decides what goes where and writes its recipes, as a person does in the editor, and the same rules grow them. When an agent chats, its words come from its AI model."
		},
		{
			title: 'The code is written with AI coding agents.',
			text: 'One developer directs the work, decides every change and commits it, and thousands of automated tests check it.'
		}
	];
</script>

<section class="border-glow-teal relative overflow-hidden rounded-lg border bg-black/40">
	<!-- The world itself, moving, with what it is and the way in -->
	<div class="relative">
		<video
			autoplay
			muted
			loop
			playsinline
			poster="/overlands/hero-ghost-poster.webp"
			aria-label="A dead tree in the Understory hung with glowing ghost fungus in golden morning light, glowing threads running out through the forest floor"
			use:calmForReducedMotion
			class="block aspect-video w-full object-cover"
		>
			<source src="/overlands/hero-ghost.webm" type="video/webm" />
			<source src="/overlands/hero-ghost.mp4" type="video/mp4" />
		</video>
		<div
			class="from-janus-bg via-janus-bg/50 pointer-events-none absolute inset-0 hidden bg-linear-to-t to-transparent md:block"
		></div>
		<div class="p-6 md:absolute md:inset-x-0 md:bottom-0 md:p-10">
			<h2 class="mb-3 text-4xl md:text-6xl">Symbios Overlands</h2>
			<p class="font-sans text-xl text-gray-100 md:text-2xl">
				A free and open creative virtual world.
			</p>
			<p class="mb-6 font-sans text-lg text-gray-300">Build yours, then walk into your friends'.</p>
			<div class="flex flex-wrap gap-3">
				<a
					href={GAME_URL}
					target="_blank"
					rel="external noopener noreferrer"
					class="bg-janus-amber hover:bg-janus-amber/80 border-janus-amber rounded border px-6 py-3 text-sm font-bold tracking-widest text-black uppercase transition-colors"
					>Enter the Overlands</a
				>
				<a
					href={SOURCE_URL}
					target="_blank"
					rel="external noopener noreferrer"
					class="hover:bg-janus-teal/20 bg-janus-teal/10 text-janus-teal border-janus-teal rounded border px-6 py-3 text-sm tracking-widest uppercase transition-colors"
					>Source code</a
				>
			</div>
			<p class="mt-3 font-sans text-sm text-gray-400">
				Runs in your web browser. Visit any world without an account, or sign in with the Bluesky
				account you already have.
			</p>
		</div>
	</div>

	<!-- What it is, in three words -->
	<div class="grid gap-6 p-6 md:grid-cols-3 md:p-10">
		{#each pillars as pillar (pillar.title)}
			<div class="border-janus-teal/30 rounded border bg-black/40 p-5">
				<h3 class="text-janus-teal mb-3 text-xl">{pillar.title}</h3>
				<p class="font-sans leading-relaxed text-gray-300">{pillar.text}</p>
			</div>
		{/each}
	</div>

	<!-- What you can do there, shown -->
	<div class="px-6 pb-6 md:px-10 md:pb-10">
		<h3 class="text-janus-teal mb-4 text-2xl">What you can do</h3>
		<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each gallery as item (item.name)}
				<figure>
					{#if item.kind === 'clip'}
						<video
							muted
							loop
							playsinline
							preload="none"
							poster="/overlands/{item.name}-poster.webp"
							aria-label={item.caption}
							use:playWhenVisible
							class="border-janus-slate/40 aspect-video w-full rounded border object-cover"
						>
							<source src="/overlands/{item.name}.webm" type="video/webm" />
							<source src="/overlands/{item.name}.mp4" type="video/mp4" />
						</video>
					{:else}
						<img
							src="/overlands/{item.name}.webp"
							alt={item.alt}
							width="960"
							height="540"
							loading="lazy"
							class="border-janus-slate/40 block aspect-video w-full rounded border object-cover"
						/>
					{/if}
					<figcaption class="mt-2 font-sans text-sm text-gray-400">{item.caption}</figcaption>
				</figure>
			{/each}
		</div>
	</div>

	<!-- Seven worlds to walk into, and one's own -->
	<div class="px-6 pb-10 md:px-10">
		<h3 class="text-janus-amber mb-4 text-2xl">Worlds to visit</h3>
		<div class="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
			{#each worlds as world (world.did)}
				<div class="border-janus-amber/40 overflow-hidden rounded border bg-black/40">
					<img
						src={world.image}
						alt={world.alt}
						width="960"
						height="540"
						loading="lazy"
						class="block aspect-video w-full object-cover"
					/>
					<div class="p-4">
						<p class="mb-1">
							<span class="text-lg text-gray-100">{world.name}</span>
							<span class="text-janus-slate text-sm">
								built by
								<a
									href={world.profile}
									target="_blank"
									rel="external noopener noreferrer"
									class="hover:text-janus-amber underline">{world.builder}</a
								>
							</span>
						</p>
						<p class="mb-3 font-sans text-sm text-gray-400">{world.text}</p>
						<a
							href={worldLink(world.did)}
							target="_blank"
							rel="external noopener noreferrer"
							class="text-janus-amber text-xs tracking-widest uppercase hover:underline"
							>Walk into {world.name}</a
						>
					</div>
				</div>
			{/each}
			<div class="border-janus-teal/40 overflow-hidden rounded border bg-black/40">
				<img
					src="/overlands/yours.webp"
					alt="A world nobody has touched yet: a small pier with a domed pavilion on golden sand beside a lagoon"
					width="960"
					height="540"
					loading="lazy"
					class="block aspect-video w-full object-cover"
				/>
				<div class="p-4">
					<p class="mb-1">
						<span class="text-lg text-gray-100">Yours</span>
						<span class="text-janus-slate text-sm">built by you</span>
					</p>
					<p class="mb-3 font-sans text-sm text-gray-400">
						It is there the moment you sign in, with its own land, weather, village and music. This
						one is as it was grown, before anyone touched it.
					</p>
					<a
						href={GAME_URL}
						target="_blank"
						rel="external noopener noreferrer"
						class="text-janus-teal text-xs tracking-widest uppercase hover:underline"
						>See what is waiting for you</a
					>
				</div>
			</div>
		</div>
	</div>

	<!-- What stays free, and how it is made -->
	<div class="grid gap-6 px-6 pb-10 md:grid-cols-2 md:px-10">
		<div class="border-janus-teal/30 rounded border bg-black/40 p-5">
			<h3 class="text-janus-teal mb-3 text-xl">What stays free</h3>
			<p class="mb-3 font-sans leading-relaxed text-gray-300">
				Overlands is free in your browser, and these will never cost money:
			</p>
			<ul class="mb-3 list-disc space-y-1 pl-5 font-sans leading-relaxed text-gray-300">
				{#each keptFree as item (item)}
					<li>{item}</li>
				{/each}
			</ul>
			<p class="font-sans leading-relaxed text-gray-300">
				If the project ever asks for money, none of this will be behind it.
			</p>
		</div>
		<div class="border-janus-teal/30 rounded border bg-black/40 p-5">
			<h3 class="text-janus-teal mb-3 text-xl">How it is made</h3>
			<p class="mb-3 font-sans leading-relaxed text-gray-300">
				Three kinds of making go into Overlands, and this is the line between them.
			</p>
			{#each making as part (part.title)}
				<p class="mb-3 font-sans leading-relaxed text-gray-300 last:mb-0">
					<strong class="text-gray-100">{part.title}</strong>
					{part.text}
				</p>
			{/each}
		</div>
	</div>
</section>
