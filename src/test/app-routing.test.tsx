import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { breeds, getBreedBySlug } from "@/lib/breeds";
import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches /breeds/$slug for every breed in Delhi NCR", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    for (const breed of breeds) {
      const matches = router.matchRoutes(`/breeds/${breed.slug}`);
      expect(matches.at(-1)?.routeId).toBe("/breeds/$slug");
      expect(getBreedBySlug(breed.slug)?.name).toBe(breed.name);
    }
  });
});
