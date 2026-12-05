import { z } from "zod";

const rankOrEmpty = z.number().min(0).max(5);
const stack = z.record(z.string().length(1), rankOrEmpty).readonly();
const cardType = z.coerce.string().min(1);

const bigText = z
  .object({
    color: z.string().min(1).optional(),
    text: z.string().min(1),
  })
  .strict()
  .readonly();

/*
 * A text object representing a colored string. The text attribute can either be a single string or
 * an array of strings.
 */
const textObject = z
  .object({
    color: z.string().min(1).optional(),
    text: z
      .string()
      .min(1)
      // eslint-disable-next-line unicorn/max-nested-calls
      .or(z.array(z.string().min(1)).min(1).readonly()),
  })
  .strict()
  .readonly();

const card = z
  .object({
    /**
     * A text label on the top of the card. Can be either a string or an object representing a
     * string.
     */
    above: z.string().min(1).or(textObject).optional(),

    /** A text label below the card. Can be either a string or an object representing a string. */
    below: z.string().min(1).or(textObject).optional(),

    /**
     * Whether the card has a clue border. A clue border will automatically be drawn if the card has
     * a type, so this allows you to reveal a card without making it look like it is clued.
     */
    border: z.boolean().optional(),

    /** The type of clue that is "on" the card. For example, "r" to signify a red clue. */
    clue: z.coerce.string().min(1).optional(),

    /** Whether the card has has a cm border around it. Defaults to false. */
    cm: z.boolean().optional(),

    /**
     * The type of card that can be crossed out. For example, "r1" to signify that it cannot be red
     * and cannot be a 1.
     */
    crossedOut: z.coerce.string().min(1).optional(),

    /** Whether the card has a wrench overlay on top of it. Defaults to false. */
    fix: z.boolean().optional(),

    /**
     * A text label in the middle of the card. (If the label is too long, it would wrap to a second
     * line and look buggy, so we limit the amount of characters.)
     */
    middleNote: z.coerce.string().min(1).max(6).optional(),

    /** Positive rank pips that should be "turned on", if any. */
    orange: z.number().min(1).optional(),

    /**
     * If the card is clued, setting this to true will change the color of the clue arrow to make it
     * look like the card is being touched again. Defaults to false.
     */
    retouched: z.boolean().optional(),

    /** Whether the card has a trash can overlay on top of it. Defaults to false. */
    trash: z.boolean().optional(),

    /** The type of card. For example, "r1" to signify a red 1. */
    type: cardType,
  })
  .strict()
  .readonly();

const player = z
  .object({
    cards: z.array(card).readonly(),
    clueGiver: z.boolean().optional(),
    name: z.coerce.string().min(1).optional(),
    offset: z.int().optional(),
    zeroClues: z.boolean().optional(),
  })
  .strict()
  .readonly();

const text = z
  .object({
    text: z.coerce
      .string()
      // A null value will coerce to the literal "null", which is not intended.
      .refine((value) => value !== "null", "The text value must not be empty."),
  })
  .strict()
  .readonly();

const space = z.object({ space: z.coerce.number() }).strict().readonly();

export const hanabiGameStateSchema = z
  .object({
    bigText: bigText.optional(),
    discarded: z.array(cardType).readonly().optional(),
    players: z
      // eslint-disable-next-line unicorn/max-nested-calls
      .array(player.or(text).or(space).or(z.literal("space")))
      .min(1)
      .readonly(),
    stacks: z.array(stack).readonly().optional(),
    suits: z
      .record(z.string().length(1), z.string().min(1))
      .readonly()
      .optional(),
  })
  .strict()
  .readonly();

export type Stack = z.infer<typeof stack>;

export type BigText = z.infer<typeof bigText>;

export type TextObject = z.infer<typeof textObject>;

export type Card = z.infer<typeof card>;

export type Player = z.infer<typeof player>;

export type Text = z.infer<typeof text>;

export type Space = z.infer<typeof space>;

export type HanabiGameState = z.infer<typeof hanabiGameStateSchema>;
