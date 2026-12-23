import { AbsoluteFill, Html5Audio } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { cn } from "./utility";

function VerseComp({
  verse,
  transliteration,
  translation,
  verse_number,
}: {
  verse: string;
  transliteration: string;
  translation: string;
  verse_number: number;
}) {
  // making rendering more resilient by removing:
  //    - transliteration if verse is medium length
  //    -- translation if verse is kinda long
  const transCopy = transliteration;
  if (transCopy.split(/[\w\s]/).length > 100) transliteration = "__________";
  if (verse_number !== 0 && !transliteration.includes("_")) {
    transliteration = `${verse_number}. ${transliteration} `;
  }
  let kinda_long: boolean = false;
  if (transCopy.split(/[\w\s]/).length > 150) kinda_long = true;
  if (transCopy.split(/[\w\s]/).length > 200) translation = "";

  console.log(verse, kinda_long, transCopy.split(/[\w\s]/).length);
  return (
    <AbsoluteFill className=" text-center justify-center bg-white ">
      <div
        className={cn(
          "pl-30 pr-45 pb-100 pt-90 bg-clip-content w-full h-full",
          { "pt-70": translation === "", "pt-80": kinda_long },
        )}
      >
        <div className="flex flex-col h-full gap-30 justify-evenly">
          <div className="flex flex-col gap-8">
            <div className="w-full text-right align-bottom">
              <div
                className={cn(
                  "w-[80%] float-right text-7xl font-uthmani font-black leading-30 ",
                  {
                    "w-[95%]": translation === "",
                    "text-6xl leading-28": kinda_long,
                  },
                )}
              >
                {verse}
              </div>
            </div>
            <div className="w-full">
              <div className="font-serif text-5xl leading-15 text-right w-[80%] float-right">
                {/*remove digit from ayah number 0 (basmallah)*/}
                {transliteration}
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-8 ">
            <div className="text-[2.5rem] leading-15 text-left w-[80%]">
              {translation}
            </div>
            <div className="text-3xl text-left">
              {translation !== "" ? "(Sahih International)" : ""}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}

export const MyComposition = ({
  verses,
}: {
  verses: {
    surahMetadata: object;
    versesArr: {
      verse: string;
      transliteration: string;
      translation: string;
      verse_audio: string;
      verse_number: number;
      duration: number;
    }[];
  };
}) => {
  // skip basmallah if its not surah fatiha
  const start_verse: number =
    verses.versesArr[0].verse_number === 0
      ? 1
      : verses.versesArr[0].verse_number;
  const end_verse: number =
    verses.versesArr[verses.versesArr.length - 1].verse_number;
  let range: string;
  if (start_verse === end_verse) {
    range = "Verse " + start_verse.toString();
  } else {
    range = `Verses ${start_verse} - ${end_verse}`;
  }

  return (
    <>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={30}>
          <AbsoluteFill className="bg-white"></AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 30 })}
        ></TransitionSeries.Transition>
        <TransitionSeries.Sequence durationInFrames={90}>
          <AbsoluteFill className="bg-white ">
            <div className="pl-30 pr-45 pt-40 pb-72 bg-clip-content w-full h-full">
              <div className="flex flex-col h-full justify-evenly">
                <div className="flex flex-col  justify-between ">
                  <div className="w-full flex flex-col gap-8 text-6xl text-right">
                    <div className="font-uthmani text-7xl">
                      سورة {verses.surahMetadata["name_arabic"]}
                    </div>
                    <div className="font-serif ">
                      Surah {verses.surahMetadata["name"]}
                    </div>
                    <div className="font-serif text-5xl">{range}</div>
                  </div>
                </div>

                <div className="flex flex-col text-6xl font-serif gap-7">
                  <div className="text-5xl"> Recited by</div>
                  <div>Mishary Al Afasy</div>
                </div>
              </div>
            </div>
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 30 })}
        ></TransitionSeries.Transition>
        <TransitionSeries.Sequence durationInFrames={60}>
          <AbsoluteFill className="bg-white"></AbsoluteFill>
        </TransitionSeries.Sequence>
        {verses.versesArr.map((val) => (
          <>
            <TransitionSeries.Transition
              presentation={fade()}
              timing={linearTiming({ durationInFrames: 30 })}
            ></TransitionSeries.Transition>

            <TransitionSeries.Sequence durationInFrames={val.duration}>
              <VerseComp
                verse={val.verse}
                verse_number={val.verse_number}
                transliteration={val.transliteration}
                translation={val.translation}
              />
              <Html5Audio src={val.verse_audio} volume={1} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition
              presentation={fade()}
              timing={linearTiming({ durationInFrames: 30 })}
            ></TransitionSeries.Transition>
            <TransitionSeries.Sequence durationInFrames={60}>
              <AbsoluteFill className="bg-white"></AbsoluteFill>
            </TransitionSeries.Sequence>
          </>
        ))}
      </TransitionSeries>
    </>
  );
};
