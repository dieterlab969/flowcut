<?php

namespace App\Enums;

enum ProjectState: string
{
    case DRAFT            = 'DRAFT';
    case SCRIPT_READY     = 'SCRIPT_READY';
    case GEN_IMAGE_DAY_1  = 'GEN_IMAGE_DAY_1';
    case GEN_IMAGE_DAY_2  = 'GEN_IMAGE_DAY_2';
    case GEN_IMAGE_DAY_3  = 'GEN_IMAGE_DAY_3';
    case EDITING_SUBTITLE = 'EDITING_SUBTITLE';
    case REVIEWING        = 'REVIEWING';
    case PUBLISHED        = 'PUBLISHED';

    /**
     * Ordered list of all states for pipeline progression.
     */
    public static function orderedStates(): array
    {
        return [
            self::DRAFT,
            self::SCRIPT_READY,
            self::GEN_IMAGE_DAY_1,
            self::GEN_IMAGE_DAY_2,
            self::GEN_IMAGE_DAY_3,
            self::EDITING_SUBTITLE,
            self::REVIEWING,
            self::PUBLISHED,
        ];
    }

    /**
     * Returns the next valid state, or null if already at terminal.
     */
    public function next(): ?self
    {
        $states = self::orderedStates();
        $index  = array_search($this, $states, true);

        return $states[$index + 1] ?? null;
    }

    /**
     * Human-readable label for display.
     */
    public function label(): string
    {
        return match ($this) {
            self::DRAFT            => 'Draft',
            self::SCRIPT_READY     => 'Script Ready',
            self::GEN_IMAGE_DAY_1  => 'Image Gen — Day 1',
            self::GEN_IMAGE_DAY_2  => 'Image Gen — Day 2',
            self::GEN_IMAGE_DAY_3  => 'Image Gen — Day 3',
            self::EDITING_SUBTITLE => 'Editing & Subtitles',
            self::REVIEWING        => 'Reviewing',
            self::PUBLISHED        => 'Published',
        };
    }

    /**
     * Returns valid transitions FROM this state.
     */
    public function allowedTransitions(): array
    {
        $next = $this->next();
        return $next ? [$next] : [];
    }

    public function isTerminal(): bool
    {
        return $this === self::PUBLISHED;
    }
}
