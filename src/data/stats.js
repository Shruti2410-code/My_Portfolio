// The three hero numbers live here so they can be updated in one place.
// Values still come from contest.js and projects.js — edit those files to change them.
import contest from './contest';
import projects from './projects';

export const heroStats = [
  {
    id: 'rating',
    value: contest.rating,
    label: `LeetCode Rating · Top ${contest.topPercent}%`,
    accessible: `LeetCode rating ${contest.rating}, top ${contest.topPercent} percent`,
    tone: 'text',
    tab: 'contests',
  },
  {
    id: 'solved',
    value: contest.problemsSolved,
    label: `Problems Solved · ${contest.longestStreakDays}d Streak`,
    accessible: `${contest.problemsSolved} problems solved, ${contest.longestStreakDays} day streak`,
    tone: 'text',
    tab: 'contests',
  },
  {
    id: 'builds',
    value: projects.length,
    label: 'Java & Spring Boot Builds',
    accessible: `${projects.length} Java and Spring Boot builds`,
    tone: 'maroon',
    tab: 'projects',
  },
];

export default heroStats;
