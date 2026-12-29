import type { Entry } from "./catalog";
export const articles: (Entry & { sections: string[][]; check: string[] })[] = [
  {
    slug: "scope-a-software-project",
    title: "How to scope a custom software project without surprises",
    category: "Software",
    headline: "Scope it before you build it.",
    image: "studio",
    summary:
      "A practical way to turn a vague idea into a clear, estimable brief.",
    sections: [
      [
        "Start with the problem",
        "Describe a task that takes too long today. Name the person doing it, the step that slows them down and what they would be able to do with the time saved.",
      ],
      [
        "List the people and the processes",
        "Follow one order from request to delivery. Include the person who approves exceptions and the systems that hold the data. These handovers often determine the true size of the project.",
      ],
      [
        "Separate the first release from later improvements",
        "For each feature, ask whether the team could finish the main task without it. Keep a separate list for useful improvements that can wait.",
      ],
      [
        "Agree on how to measure success",
        "Record a baseline for time spent, errors or support requests. Agree on a date and a person to compare the same measure after launch.",
      ],
    ],
    check: [
      "Problem and intended outcome",
      "Users and their daily tasks",
      "Prioritised feature list",
      "Budget, dates and integrations",
      "Measures and owners",
    ],
  },
  {
    slug: "usability-checks",
    title: "Five usability checks you can run in an afternoon",
    category: "Design",
    headline: "Walk through a task from first click to finish.",
    image: "tablet",
    summary:
      "Find the biggest points of friction before committing to a redesign.",
    sections: [
      [
        "Choose a real task",
        "Ask someone unfamiliar with the product to find an invoice and download it. Give them the goal without showing the route.",
      ],
      [
        "Watch the first click",
        "Record the first label they choose. If the label makes sense to them but leads elsewhere, review the navigation language.",
      ],
      [
        "Use only the keyboard",
        "Complete the same task using Tab, Enter and Escape. Look for missing focus indicators and places where the focus gets stuck.",
      ],
      [
        "Trigger an error",
        "Leave a required field empty. Check whether the message explains how to recover and whether the previous answers survive.",
      ],
      [
        "Try a narrow screen",
        "Repeat the task on a phone. Check that the keyboard does not cover the action and that zooming keeps all controls reachable.",
      ],
    ],
    check: [
      "Record the task and first click",
      "List blocked actions",
      "Retest the highest-impact fix",
    ],
  },
  {
    slug: "power-bi-model",
    title: "Why your Power BI dashboard needs a data model first",
    category: "Data",
    image: "data",
    headline: "Define what a row means.",
    summary:
      "A practical foundation for consistent measures and trustworthy totals.",
    sections: [
      [
        "Identify the grain",
        "A row might represent an order or one item in that order. Mixing both can count the shipping fee several times.",
      ],
      [
        "Separate facts from descriptions",
        "Keep quantities and amounts in a transaction table. Link it to product, customer and date tables through stable keys.",
      ],
      [
        "Validate the measures",
        "Pick one week and a small customer group. Reconcile totals with the original records before adding filters and charts.",
      ],
    ],
    check: [
      "One definition per measure",
      "Documented relationships",
      "Known totals for validation",
    ],
  },
  {
    slug: "excel-skills",
    title: "Excel skills every analyst should have",
    category: "Training",
    image: "training",
    headline: "Make the next refresh easier.",
    summary:
      "From structured references to pivot tables, build a workbook that lasts.",
    sections: [
      [
        "Keep the input intact",
        "Use a separate sheet for imported records. Convert the range to a table so formulas can refer to column names.",
      ],
      [
        "Look up with a stable key",
        "Match customer IDs rather than names. Flag missing records explicitly so an unmatched entry cannot look like a zero.",
      ],
      [
        "Test the refresh",
        "Add one new row, refresh the pivot table and check that the expected totals change. Document the steps for the next analyst.",
      ],
    ],
    check: ["Unique identifiers", "Visible exceptions", "Refresh instructions"],
  },
  {
    slug: "api-integration",
    title: "APIs that age well",
    category: "Software",
    image: "software",
    headline: "Design for the second integration.",
    summary: "How to manage change when several teams depend on one interface.",
    sections: [
      [
        "Define the contract",
        "Document fields, units, time zones and error responses. Include examples for an empty result as well as a successful one.",
      ],
      [
        "Plan for retries",
        "A timeout does not tell the caller whether an order was created. Use an idempotency key so that retrying the same operation does not create another order.",
      ],
      [
        "Give consumers a migration path",
        "Introduce changes alongside the current interface and measure usage before retiring an old field.",
      ],
    ],
    check: ["Example responses", "Retry behaviour", "Migration notes"],
  },
  {
    slug: "readable-sql",
    title: "SQL habits that make queries easier to trust",
    category: "Data",
    image: "city",
    headline: "Leave a trail from input to total.",
    summary:
      "Small naming, testing and structure choices that make reports easier to verify.",
    sections: [
      [
        "Name each step",
        "Separate eligible orders, returns and net sales into named query steps. A reader should be able to explain each one in a sentence.",
      ],
      [
        "Count before joining",
        "Compare the row count and distinct order count before and after a join. An unexpected increase often signals duplicate keys.",
      ],
      [
        "Test boundary dates",
        "Use a known transaction at midnight and another at the end of a reporting period. Check inclusion consistently across time zones.",
      ],
    ],
    check: ["Named steps", "Expected row counts", "Boundary cases"],
  },
];
