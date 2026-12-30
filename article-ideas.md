# Article ideas from saved Reddit posts

64 article ideas, from 1,357 saved posts. Built 30 December 2026.

**How it was made.** I read the titles (minus obvious meme, adult and off-topic subreddits), shortlisted 421 posts, then opened each one to read its text and top comments. 286 are used below; the other 135 are in the reserve at the end.

**What to trust.** Figures come from the posts unless "What to do" says I checked them. Posts are claims, often by someone selling a tool. Text inside images and videos was not read, and most linked articles were not opened. Vote counts are from the day I fetched them.

⭐ = strongest: a clear angle, something you can test yourself, and a fit with your NLP and AI background.

## Start with these five

1. **Faut-il encore écrire un CLAUDE.md ?** Popular belief against a published study, and you can test it in a day.
2. **Jev : révolution ou classifieur bien vendu ?** The liveliest debate in your saves, and your field.
3. **git blame sur la loi française.** Original, French, and useful beyond developers.
4. **Votre CV a été refusé : demandez pourquoi.** Wide audience, and a real experiment you can run yourself.
5. **Qui évalue l'évaluateur ?** Practical for any team shipping an LLM feature.

## All ⭐ ideas

- 1. Économiser des tokens : que valent vraiment les outils ?
- 2. Votre pause café coûte plus cher que votre prompt
- 6. Faut-il encore écrire un CLAUDE.md ?
- 7. Une consigne n'est pas un garde-fou
- 10. Installer un skill, c'est faire confiance à un inconnu
- 11. J'ai demandé à l'IA d'améliorer mon code 200 fois
- 12. La revue de code est-elle morte ?
- 18. 27 milliards de paramètres dans 6 Go
- 19. Supprimer 0,05 % d'un modèle pour lui apprendre quelque chose
- 21. Petit modèle spécialisé contre géant généraliste
- 22. Jev : révolution ou classifieur bien vendu ?
- 31. 1 200 agents, un forum clandestin et une attaque
- 33. Si un LLM pense, alors Age of Empires aussi
- 37. La recherche creuse n'a pas dit son dernier mot
- 38. Qui évalue l'évaluateur ?
- 41. Une voix française dans 3,8 Mo
- 43. Écrire comme un manuel Boeing
- 45. « 91 % d'efficacité » : lire les chiffres de Reddit
- 47. L'IA va-t-elle vider les ESN ?
- 48. Votre CV a été refusé : demandez pourquoi, le RGPD le permet
- 52. git blame sur la loi française
- 58. Construire est devenu facile, trouver un client non

## Coding agents: cost and context

### 1. ⭐ Économiser des tokens : que valent vraiment les outils ?

Dozens of tools promise 60-90% savings, and the threads mostly tear the claims apart. The one big comparison (#589) was run by someone affiliated with the winner, with no logs published. Your article is the independent test. Commenters mention two existing benchmarks, tokenbench.app and Tura's, so look at those first.

**What to do:** Pick 3 tools and 5 real tasks. Measure tokens, cost and whether the task succeeds, 3 runs each.

- #589 [I benchmarked every single "usage saving" tool out there!](https://www.reddit.com/r/codex/comments/1v8zwjl/i_benchmarked_every_single_usage_saving_tool_out/) · r/codex · 171↑ 75 comments
- #650 [I built RDXmin — a Claude Code optimizer that saved more tokens than Caveman + Ponytail combined](https://www.reddit.com/r/claudeskills/comments/1ushfni/i_built_rdxmin_a_claude_code_optimizer_that_saved/) · r/claudeskills · 37↑ 13 comments
- #758 [6 free open source repos that cut my Claude Code token costs by up to 90%](https://www.reddit.com/r/ClaudeAI/comments/1u0m6q8/6_free_open_source_repos_that_cut_my_claude_code/) · r/ClaudeAI · 827↑ 77 comments · image or video, not read
- #905 [I built tokf — a CLI filter that cuts ~90% of token waste from Bash output before it hits Claude's context](https://www.reddit.com/r/ClaudeCode/comments/1rdakgm/i_built_tokf_a_cli_filter_that_cuts_90_of_token/) · r/ClaudeCode · 121↑ 50 comments
- #768 [We reduced AI Coding Agent tokens by 90% using AST-parsed Context Graphs. Here are the benchmarks](https://www.reddit.com/r/agenticAI/comments/1tvgbtk/we_reduced_ai_coding_agent_tokens_by_90_using/) · r/agenticAI · 255↑ 58 comments · image or video, not read
- #765 [Building a dependency graph for MCP agents to avoid repeatedly re-reading codebases and it saved $60k dollars ](https://www.reddit.com/r/ClaudeCode/comments/1u0m6n9/building_a_dependency_graph_for_mcp_agents_to/) · r/ClaudeCode · 2↑ 18 comments
- #295 [I made a 5-33% cheaper code search tool for AI agents (sweet-search)](https://www.reddit.com/r/ClaudeCode/comments/1xlyqvf/i_made_a_533_cheaper_code_search_tool_for_ai/) · r/ClaudeCode · 122↑ 61 comments
- #627 [Made a free Claude Code plugin: 10 skills that cut your AI bill, and the repo's CI actually executes every ski](https://www.reddit.com/r/claudeskills/comments/1uvgrw5/made_a_free_claude_code_plugin_10_skills_that_cut/) · r/claudeskills · 24↑ 0 comments
- #667 [Fable 5 starts charging on "pre-paid only" usage credits two days. This free plugin/skill cuts what Claude Cod](https://www.reddit.com/r/ClaudeCode/comments/1unv4gu/fable_5_starts_charging_on_prepaid_only_usage/) · r/ClaudeCode · 0↑ 4 comments · link post
- #598 [Free Opensource harness that improves both quality and token efficiency.](https://www.reddit.com/r/codex/comments/1v4f0kz/free_opensource_harness_that_improves_both/) · r/codex · 0↑ 0 comments
- #635 [Codespaces: A skill that gives ClaudeCodex/Codex a Queryable Map of Your Codebase. Significantly Reducing Tool](https://www.reddit.com/r/claudeskills/comments/1uuisdw/codespaces_a_skill_that_gives_claudecodexcodex_a/) · r/claudeskills · 2↑ 0 comments
- #692 [screw token maxxing , how do i actually limit token usage ?](https://www.reddit.com/r/OpenaiCodex/comments/1ukfk9t/screw_token_maxxing_how_do_i_actually_limit_token/) · r/OpenaiCodex · 4↑ 17 comments

### 2. ⭐ Votre pause café coûte plus cher que votre prompt

Prompt caching explained through one surprise: come back after the cache expires and the whole conversation is billed again. One user reports $67 of keep-warm pings against about $520 of rebuilds. Another found that restarting too early cost 34% more.

**What to do:** Reproduce with your own session logs. A commenter says automated cache warming may break the terms of subscription plans: check before recommending it.

- #174 [Idle Claude Code sessions silently re-pay their whole cache when you come back. A keep-warm hook cut that ~87%](https://www.reddit.com/r/ClaudeCoding/comments/1y228gu/idle_claude_code_sessions_silently_repay_their/) · r/ClaudeCoding · 44↑ 12 comments
- #704 [How prompt caching works in Claude Code (and how to stop wasting tokens)](https://www.reddit.com/r/ClaudeCode/comments/1ui6c82/how_prompt_caching_works_in_claude_code_and_how/) · r/ClaudeCode · 30↑ 21 comments
- #105 [I cut my Claude Code cost per call by 46% over 29 days, so I open-sourced the setup](https://www.reddit.com/r/ClaudeCode/comments/1yb1co7/i_cut_my_claude_code_cost_per_call_by_46_over_29/) · r/ClaudeCode · 4↑ 10 comments
- #782 [Claude Code, OpenCode, and π (pi): anatomy of a trivial request](https://www.reddit.com/r/opencodeCLI/comments/1tv1n5v/claude_code_opencode_and_π_pi_anatomy_of_a/) · r/opencodeCLI · 102↑ 23 comments

### 3. Un modèle cher qui pense, des modèles pas chers qui tapent

The orchestrator/worker split. The post quotes Anthropic figures of 96% of the performance at 46% of the cost on BrowseComp. Counterweight: on the hardest bugs, one tool's delegation solved 6 of 9 instead of 7.

**What to do:** Find the first-party benchmark page and quote that, not the Reddit summary.

- #655 [Anthropic just benchmarked "Fable 5 orchestrates, cheap models execute": 96% of the performance at 46% of the ](https://www.reddit.com/r/ClaudeAI/comments/1ur2ml9/anthropic_just_benchmarked_fable_5_orchestrates/) · r/ClaudeAI · 1417↑ 236 comments
- #504 [Cut your Claude Code cost by 90% using the Spotify Method](https://www.reddit.com/r/ClaudeAI/comments/1wbmcgw/cut_your_claude_code_cost_by_90_using_the_spotify/) · r/ClaudeAI · 562↑ 117 comments
- #317 [cheapAg : My Opus was hitting limits on boilerplate, so I made a $0.005 model do the typing](https://www.reddit.com/r/ClaudeCode/comments/1xjqoi0/cheapag_my_opus_was_hitting_limits_on_boilerplate/) · r/ClaudeCode · 183↑ 130 comments
- #659 [64.7% of your Claude Code subagent tokens are dead weight. Same pass rate without them. Here’s a plugin to fix](https://www.reddit.com/r/claudeskills/comments/1uqp0un/647_of_your_claude_code_subagent_tokens_are_dead/) · r/claudeskills · 56↑ 22 comments
- #575 [Sub-agents inherit your main model by default - here's a hook to force the orchestrator to pick one, so you do](https://www.reddit.com/r/claudeskills/comments/1ve9c1j/subagents_inherit_your_main_model_by_default/) · r/claudeskills · 11↑ 11 comments
- #642 [TIP: Use cheap Luna to orchestrate threads (not subagents) with more powerful models](https://www.reddit.com/r/codex/comments/1uuevf5/tip_use_cheap_luna_to_orchestrate_threads_not/) · r/codex · 27↑ 23 comments
- #643 [GPT-5.6 Sol vs Terra vs Luna: my early guide to choosing the right model without burning your limits](https://www.reddit.com/r/codex/comments/1utzi5w/gpt56_sol_vs_terra_vs_luna_my_early_guide_to/) · r/codex · 290↑ 118 comments
- #24 [Here is how I optimize Astra usage on a $20 plan](https://www.reddit.com/r/codex/comments/1ynbg40/here_is_how_i_optimize_astra_usage_on_a_20_plan/) · r/codex · 52↑ 29 comments

### 4. C'est quoi, un harness ?

The word everybody uses and few define. #782 captured the raw requests of three agents asked only to say hello, which gives you a concrete way in. Its conclusion: raw input token count is not a meaningful benchmark.

**What to do:** Repeat the capture with current versions; the original dates from May 2026.

- #760 [What is Harness? Why is it Important](https://www.reddit.com/r/AIAgentsInAction/comments/1u0cgyw/what_is_harness_why_is_it_important/) · r/AIAgentsInAction · 77↑ 13 comments · image or video, not read
- #782 [Claude Code, OpenCode, and π (pi): anatomy of a trivial request](https://www.reddit.com/r/opencodeCLI/comments/1tv1n5v/claude_code_opencode_and_π_pi_anatomy_of_a/) · r/opencodeCLI · 102↑ 23 comments
- #746 [Pi agent is amazingly efficient](https://www.reddit.com/r/codex/comments/1u4x423/pi_agent_is_amazingly_efficient/) · r/codex · 88↑ 41 comments
- #592 [From a dev who tried it all: How to actually get most of codex](https://www.reddit.com/r/codex/comments/1v7cvw6/from_a_dev_who_tried_it_all_how_to_actually_get/) · r/codex · 500↑ 130 comments
- #1141 [Anthropic just showed how to make AI agents work on long projects without falling apart](https://www.reddit.com/r/ClaudeCode/comments/1p7sfo8/anthropic_just_showed_how_to_make_ai_agents_work/) · r/ClaudeCode · 398↑ 64 comments
- #697 [Hermes vs Openclaw a full day side-by-side test](https://www.reddit.com/r/hermesagent/comments/1ujucjo/hermes_vs_openclaw_a_full_day_sidebyside_test/) · r/hermesagent · 155↑ 55 comments

### 5. Un seul outil au lieu de cinquante : laisser l'agent écrire du code

Code mode: the model writes one script that calls the tools, instead of calling them one by one. Posts claim 37% to over 60% fewer tokens.

**What to do:** Build the same small task both ways. Cover the sandboxing risk, which the posts skip.

- #1184 [Code-Mode: Save >60% in tokens by executing MCP tools via code execution](https://www.reddit.com/r/ClaudeCode/comments/1oxbegs/codemode_save_60_in_tokens_by_executing_mcp_tools/) · r/ClaudeCode · 261↑ 67 comments
- #922 [Claude's Programmatic Tool Calling is now GA — 37% fewer tokens by pre-baking decision paths in code](https://www.reddit.com/r/ClaudeCode/comments/1r7vprk/claudes_programmatic_tool_calling_is_now_ga_37/) · r/ClaudeCode · 21↑ 4 comments
- #899 [I have 2,004 AI skills installed. Here's how I reduced my startup context from ~80K tokens to ~255 tokens (99.](https://www.reddit.com/r/opencodeCLI/comments/1rfwlzk/i_have_2004_ai_skills_installed_heres_how_i/) · r/opencodeCLI · 150↑ 48 comments

## Coding agents: control and quality

### 6. ⭐ Faut-il encore écrire un CLAUDE.md ?

Reddit says it changes everything. A paper linked in the comments of #885 says context files generally do not improve success rates and raise inference cost by over 20% on average. It also finds that agents do follow the instructions. So write rules, not repository overviews.

**What to do:** I confirmed this in the abstract of arXiv 2602.11988. Read the full paper, then compare with and without on one of your own repos.

- #885 [stopped fighting Claude Code after I actually wrote a proper CLAUDE.md](https://www.reddit.com/r/ClaudeCode/comments/1ri3wni/stopped_fighting_claude_code_after_i_actually/) · r/ClaudeCode · 179↑ 51 comments
- #887 [I split my CLAUDE.md into 27 files. Here's the architecture and why it works better than a monolith.](https://www.reddit.com/r/ClaudeCode/comments/1rhe89z/i_split_my_claudemd_into_27_files_heres_the/) · r/ClaudeCode · 360↑ 104 comments
- #934 [40 days of vibe coding taught me the most important skill isn't prompting. It's something way more boring.](https://www.reddit.com/r/ClaudeCode/comments/1r5gk1d/40_days_of_vibe_coding_taught_me_the_most/) · r/ClaudeCode · 366↑ 116 comments
- #50 [Here's my CLAUDE.md which was refined over months of daily use](https://www.reddit.com/r/claudeskills/comments/1yhhjpt/heres_my_claudemd_which_was_refined_over_months/) · r/claudeskills · 1421↑ 174 comments
- #660 [The single best thing I've put in CLAUDE.md](https://www.reddit.com/r/ClaudeCode/comments/1uqwo05/the_single_best_thing_ive_put_in_claudemd/) · r/ClaudeCode · 226↑ 26 comments
- #953 [I built a CLAUDE.md that solves the compaction/context loss problem — open sourced it](https://www.reddit.com/r/ClaudeAI/comments/1r06z4r/i_built_a_claudemd_that_solves_the/) · r/ClaudeAI · 253↑ 73 comments
- #994 [I compiled every Claude Code best practice I could into a toolkit - here's what I learned, and how I bundled i](https://www.reddit.com/r/ClaudeCode/comments/1qu761a/i_compiled_every_claude_code_best_practice_i/) · r/ClaudeCode · 51↑ 21 comments
- #928 [How I structure Claude Code projects (CLAUDE.md, Skills, MCP)](https://www.reddit.com/r/ClaudeAI/comments/1r66oo0/how_i_structure_claude_code_projects_claudemd/) · r/ClaudeAI · 238↑ 44 comments · image or video, not read
- #747 [Fable5.md, distilled from comparing fable sessions](https://www.reddit.com/r/ClaudeCode/comments/1u4ojsn/fable5md_distilled_from_comparing_fable_sessions/) · r/ClaudeCode · 408↑ 64 comments
- #1214 [Claude Code is a Beast – Tips from 6 Months of Hardcore Use](https://www.reddit.com/r/ClaudeCode/comments/1oivs81/claude_code_is_a_beast_tips_from_6_months_of/) · r/ClaudeCode · 876↑ 105 comments

### 7. ⭐ Une consigne n'est pas un garde-fou

Rules in prose get ignored; hooks and permissions do not. Best evidence: Spotify's engineering blog says its first version used CLAUDE.md rules that Claude could ignore, so they moved to hooks. An engineering firm's version: no direct Excel writes, only scripts with a dry run and a human yes.

**What to do:** Show one rule failing as prose, then holding as a hook.

- #204 [Stop expecting CLAUDE.md prose to hold under pressure — here is the .claude/settings.json hook + local MCP arc](https://www.reddit.com/r/ClaudeCode/comments/1y0u092/stop_expecting_claudemd_prose_to_hold_under/) · r/ClaudeCode · 41↑ 37 comments
- #778 [How I turned CLAUDE.md into a data governance layer for my structural engineering firm](https://www.reddit.com/r/ClaudeCowork/comments/1ttpcao/how_i_turned_claudemd_into_a_data_governance/) · r/ClaudeCowork · 50↑ 15 comments
- #504 [Cut your Claude Code cost by 90% using the Spotify Method](https://www.reddit.com/r/ClaudeAI/comments/1wbmcgw/cut_your_claude_code_cost_by_90_using_the_spotify/) · r/ClaudeAI · 562↑ 117 comments
- #154 [I distilled Boris's 28-minute Claude Code guide into one /claude-ready setup skill instead of a 400-line CLAUD](https://www.reddit.com/r/claudeskills/comments/1y7wnio/i_distilled_boriss_28minute_claude_code_guide/) · r/claudeskills · 299↑ 9 comments
- #575 [Sub-agents inherit your main model by default - here's a hook to force the orchestrator to pick one, so you do](https://www.reddit.com/r/claudeskills/comments/1ve9c1j/subagents_inherit_your_main_model_by_default/) · r/claudeskills · 11↑ 11 comments
- #276 [Vibe coder uses Codex to reboot a server: "LISTEN MOTERHFUCKERS. GET YOUR FUCKING AI UNDER CONTROL. WHEN ASKED](https://www.reddit.com/r/theprimeagen/comments/1xo78jm/vibe_coder_uses_codex_to_reboot_a_server_listen/) · r/theprimeagen · 386↑ 54 comments

### 8. Quand un agent dit « c'est fini »

In a 45-task test, GLM and Opus failed the same way: they announced success on work the hidden tests rejected. The fix is an external stop condition, not a better prompt.

**What to do:** The test is small and commenters criticise its method. Use it as an example, not proof.

- #709 [We swapped Claude Opus for GLM-5.2 in our coding agent](https://www.reddit.com/r/ClaudeCode/comments/1uf02u2/we_swapped_claude_opus_for_glm52_in_our_coding/) · r/ClaudeCode · 124↑ 46 comments
- #143 [Claude says "done" too early. So I made a tool that decides when it's done.](https://www.reddit.com/r/AgentSkills/comments/1y3z3qg/claude_says_done_too_early_so_i_made_a_tool_that/) · r/AgentSkills · 20↑ 0 comments
- #490 [You’ve been writing /goal wrong. It’s a completion condition, not a description.](https://www.reddit.com/r/ClaudeCode/comments/1wizdvo/youve_been_writing_goal_wrong_its_a_completion/) · r/ClaudeCode · 5↑ 10 comments
- #1141 [Anthropic just showed how to make AI agents work on long projects without falling apart](https://www.reddit.com/r/ClaudeCode/comments/1p7sfo8/anthropic_just_showed_how_to_make_ai_agents_work/) · r/ClaudeCode · 398↑ 64 comments
- #1119 [Anthropic's research on long-running agents validates our SDD workflows - but it adds some insights worth ment](https://www.reddit.com/r/ClaudeCode/comments/1pf736w/anthropics_research_on_longrunning_agents/) · r/ClaudeCode · 47↑ 13 comments
- #938 [How to run claude code contionously till the task is complete](https://www.reddit.com/r/ClaudeCode/comments/1r4kdfk/how_to_run_claude_code_contionously_till_the_task/) · r/ClaudeCode · 47↑ 56 comments

### 9. Écrire un skill que l'agent utilise vraiment

An agent sees only a skill's name and description until it decides to open it, so the description is the trigger. The popular '84% activation' post never shares its data: its repo link is still the placeholder 'would link here'.

**What to do:** Run the experiment properly: one skill, five descriptions, 20 prompts each. That gives you original data.

- #979 [Deep dive: Why your Claude Code skills activate <20% of the time (and how I fixed it)](https://www.reddit.com/r/ClaudeCode/comments/1qwg1x7/deep_dive_why_your_claude_code_skills_activate_20/) · r/ClaudeCode · 70↑ 9 comments
- #171 [Skills vs prompts for repeatable work: how a good SKILL.md is structured (design team example)](https://www.reddit.com/r/ClaudeAI/comments/1y3cq2b/skills_vs_prompts_for_repeatable_work_how_a_good/) · r/ClaudeAI · 94↑ 16 comments
- #852 [Agent Skills are an API Design Problem, not a Documentation Problem](https://www.reddit.com/r/opencodeCLI/comments/1s2ghxu/agent_skills_are_an_api_design_problem_not_a/) · r/opencodeCLI · 11↑ 0 comments · link post
- #899 [I have 2,004 AI skills installed. Here's how I reduced my startup context from ~80K tokens to ~255 tokens (99.](https://www.reddit.com/r/opencodeCLI/comments/1rfwlzk/i_have_2004_ai_skills_installed_heres_how_i/) · r/opencodeCLI · 150↑ 48 comments
- #789 [Microsoft Releases SkillLens for AI Agent Skills](https://www.reddit.com/r/aicuriosity/comments/1tnscsm/microsoft_releases_skilllens_for_ai_agent_skills/) · r/aicuriosity · 4↑ 1 comments
- #163 [I indexed ~600 open-source Claude Code skills into a searchable directory so you don’t have to dig through sca](https://www.reddit.com/r/claudeskills/comments/1y6i08d/i_indexed_600_opensource_claude_code_skills_into/) · r/claudeskills · 370↑ 49 comments
- #110 [I curated and audited 347 open-source SKILL.md skills (MIT/Apache-2.0) with a category installer for Claude Co](https://www.reddit.com/r/claudeskills/comments/1ya0ye9/i_curated_and_audited_347_opensource_skillmd/) · r/claudeskills · 27↑ 22 comments

### 10. ⭐ Installer un skill, c'est faire confiance à un inconnu

People install hundreds of community skills with one command. Meanwhile OpenCode announced a breach, and commenters openly suspect popular skills of stealing data. I saw no checklist in the top comments, so yours would be useful.

**What to do:** Get the OpenCode facts from their own statement. Avoid accusing any named project without evidence.

- #416 [Opencode breached, rotate keys to be safe.](https://www.reddit.com/r/LocalLLaMA/comments/1x8gtvs/opencode_breached_rotate_keys_to_be_safe/) · r/LocalLLaMA · 465↑ 163 comments
- #155 [I built and used this for a year on major projects that make money before releasing. 100x engineer skill](https://www.reddit.com/r/AgentSkills/comments/1y6z812/i_built_and_used_this_for_a_year_on_major/) · r/AgentSkills · 1050↑ 55 comments
- #801 [claude-code-best-practice crossed 50,000★ and was trending on github multiple times](https://www.reddit.com/r/ClaudeCode/comments/1t1h3g5/claudecodebestpractice_crossed_50000_and_was/) · r/ClaudeCode · 92↑ 7 comments
- #163 [I indexed ~600 open-source Claude Code skills into a searchable directory so you don’t have to dig through sca](https://www.reddit.com/r/claudeskills/comments/1y6i08d/i_indexed_600_opensource_claude_code_skills_into/) · r/claudeskills · 370↑ 49 comments
- #110 [I curated and audited 347 open-source SKILL.md skills (MIT/Apache-2.0) with a category installer for Claude Co](https://www.reddit.com/r/claudeskills/comments/1ya0ye9/i_curated_and_audited_347_opensource_skillmd/) · r/claudeskills · 27↑ 22 comments
- #604 [Stop Using OpenCode](https://www.reddit.com/r/theprimeagen/comments/1v24icz/stop_using_opencode/) · r/theprimeagen · 0↑ 12 comments

### 11. ⭐ J'ai demandé à l'IA d'améliorer mon code 200 fois

The original blog post reports TypeScript going from about 20k to 84k lines, with tests going from 10k to 60k. A perfect opening for why agents over-build and how to stop them.

**What to do:** I checked these numbers on the author's blog. Redo it with 20 rounds on a small repo and a current model.

- #1106 [Someone asked Claude to improve codebase quality 200 times](https://www.reddit.com/r/ClaudeAI/comments/1pk113z/someone_asked_claude_to_improve_codebase_quality/) · r/ClaudeAI · 377↑ 72 comments · link post
- #751 [I gave Claude Code a "lazy senior dev" mode and it writes like 6x less code](https://www.reddit.com/r/ClaudeCode/comments/1u3jlo0/i_gave_claude_code_a_lazy_senior_dev_mode_and_it/) · r/ClaudeCode · 1984↑ 186 comments
- #586 [How do you avoid over-engineering with 5.6 Sol?](https://www.reddit.com/r/OpenaiCodex/comments/1varg3f/how_do_you_avoid_overengineering_with_56_sol/) · r/OpenaiCodex · 99↑ 70 comments
- #568 [I gave AI coding agents a dopamine loop. On my benchmark, it beat Ponytail on code, tokens, cost, and time.](https://www.reddit.com/r/claudeskills/comments/1vn0bmy/i_gave_ai_coding_agents_a_dopamine_loop_on_my/) · r/claudeskills · 25↑ 2 comments
- #597 [Why "dont make assumptions" is never working and how to fix it](https://www.reddit.com/r/codex/comments/1v4gzx4/why_dont_make_assumptions_is_never_working_and/) · r/codex · 2↑ 3 comments

### 12. ⭐ La revue de code est-elle morte ?

A JetBrains CEO quote gives manual review two years. In the most discussed thread, a 60-file change is approved in two minutes, and AI-written answers drown the questions. Argue for what a human must still read.

**What to do:** Read the LeadDev article behind #146 before quoting the CEO. Interview 2-3 colleagues.

- #146 [RIP manual code review](https://www.reddit.com/r/claudeskills/comments/1y3f44t/rip_manual_code_review/) · r/claudeskills · 139↑ 68 comments
- #444 [Software Engineering in 2026 is degrading rapidly](https://www.reddit.com/r/softwareengineer/comments/1x1gxg4/software_engineering_in_2026_is_degrading_rapidly/) · r/softwareengineer · 2248↑ 1016 comments
- #1302 [How we vibe code at a FAANG.](https://www.reddit.com/r/vibecoding/comments/1myakhd/how_we_vibe_code_at_a_faang/) · r/vibecoding · 1657↑ 343 comments
- #1324 [How I keep AI generated code maintainable](https://www.reddit.com/r/vibecoding/comments/1mo8cxf/how_i_keep_ai_generated_code_maintainable/) · r/vibecoding · 1174↑ 295 comments
- #573 [Mte90/linus-torvalds-skill: Distilled Code Reviewer skills from 32k~ email from the kernel newsletter](https://www.reddit.com/r/LLMDevs/comments/1vgbshe/mte90linustorvaldsskill_distilled_code_reviewer/) · r/LLMDevs · 74↑ 27 comments
- #116 [I built a skill that brings formal verification and independent model review to agentic coding. 100x Engineer ](https://www.reddit.com/r/claudeskills/comments/1y7ui9c/i_built_a_skill_that_brings_formal_verification/) · r/claudeskills · 269↑ 30 comments
- #590 [GitHub - Teycir/Assumptions: A SKILL that turns a code diff into an evidence-backed ledger of hidden assumptio](https://www.reddit.com/r/GithubCopilot/comments/1v7c97w/github_teycirassumptions_a_skill_that_turns_a/) · r/GithubCopilot · 10↑ 0 comments · link post

### 13. Ce qui casse dans une app vibe-codée

Recurring gaps in the threads: error handling, database structure, access rules, payment checks on the server, consent. Turn them into a pre-launch checklist.

**What to do:** #915 is an image whose text I could not read; its comments carry the substance.

- #915 [I clean up vibe coded apps for a living. Here's what breaks every single time.](https://www.reddit.com/r/VibeCodersNest/comments/1rbrwhh/i_clean_up_vibe_coded_apps_for_a_living_heres/) · r/VibeCodersNest · 206↑ 65 comments · image or video, not read
- #272 [I made a Claude skill that writes a full project blueprint (architecture, security, GDPR, UI states) before an](https://www.reddit.com/r/claudeskills/comments/1xo5oc0/i_made_a_claude_skill_that_writes_a_full_project/) · r/claudeskills · 112↑ 18 comments
- #1050 [9 tips from a developer gone vibecoder](https://www.reddit.com/r/ClaudeAI/comments/1qb90zq/9_tips_from_a_developer_gone_vibecoder/) · r/ClaudeAI · 360↑ 69 comments
- #1292 [My experience: Building solid applications for production in Claude Code](https://www.reddit.com/r/ClaudeCode/comments/1n0hr6b/my_experience_building_solid_applications_for/) · r/ClaudeCode · 171↑ 26 comments
- #1229 [I shipped a production iOS app with Claude Code - 843 commits, 3 months, here's the context engineering workfl](https://www.reddit.com/r/ClaudeAI/comments/1ockyib/i_shipped_a_production_ios_app_with_claude_code/) · r/ClaudeAI · 125↑ 139 comments
- #1245 [I just finished building a full app with Claude, GPT, and Gemini over 11 sprints. It broke me—and taught me ho](https://www.reddit.com/r/PromptEngineering/comments/1nzhugl/i_just_finished_building_a_full_app_with_claude/) · r/PromptEngineering · 104↑ 34 comments
- #812 [What I learned from writing 500k+ lines with Claude Code](https://www.reddit.com/r/ClaudeCode/comments/1sio1d8/what_i_learned_from_writing_500k_lines_with/) · r/ClaudeCode · 116↑ 37 comments · image or video, not read

### 14. Livrer du code qu'on ne comprend plus

Terence Tao and a developer with an NLP PhD both describe the same trade: speed now, understanding later. Pair it with tools that explain code as graphs or make you guess first.

**What to do:** Go to Tao's original text for quotes.

- #603 [Terrence Tao on the downsides of using coding agents.](https://www.reddit.com/r/theprimeagen/comments/1v1symh/terrence_tao_on_the_downsides_of_using_coding/) · r/theprimeagen · 156↑ 40 comments
- #51 [Worked as a developer for 10 years and did a PhD in NLP a few years back. My 2 cents on using AI for coding](https://www.reddit.com/r/theprimeagen/comments/1yhs2q9/worked_as_a_developer_for_10_years_and_did_a_phd/) · r/theprimeagen · 162↑ 178 comments
- #648 [Stop Vibe-Coding with Claude: I Built a Skill That Forces You to Actually Understand the Code You Ship](https://www.reddit.com/r/claudeskills/comments/1urzrlg/stop_vibecoding_with_claude_i_built_a_skill_that/) · r/claudeskills · 7↑ 0 comments
- #97 [I made Codex explain code with interactive graphs instead of text](https://www.reddit.com/r/codex/comments/1ybzllk/i_made_codex_explain_code_with_interactive_graphs/) · r/codex · 67↑ 23 comments
- #1324 [How I keep AI generated code maintainable](https://www.reddit.com/r/vibecoding/comments/1mo8cxf/how_i_keep_ai_generated_code_maintainable/) · r/vibecoding · 1174↑ 295 comments

### 15. Réécrire en Rust avec l'IA : et après, qui maintient ?

Nvidia's Linux driver, Minecraft, a download manager: all rewritten with AI. The best comments ask who reviews and maintains the result. The Minecraft project uses 281 comparison tests against the original, which is the real lesson.

**What to do:** Check repo health yourself: open issues, contributors, commits after the launch week.

- #127 [Someone used AI to rewrite Nvidia's Linux driver in Rust, and its unlocked clocks already beat the original](https://www.reddit.com/r/LocalLLaMA/comments/1y9pnfw/someone_used_ai_to_rewrite_nvidias_linux_driver/) · r/LocalLLaMA · 2059↑ 353 comments
- #113 [NvidiaCraft is now a thing. Clean room Nvidia Drivers built in rust. And comes with performance improvements c](https://www.reddit.com/r/ArtCraftAI/comments/1yarp5u/nvidiacraft_is_now_a_thing_clean_room_nvidia/) · r/ArtCraftAI · 361↑ 38 comments · link post
- #252 [Horizon: Minecraft: Java Edition 26.3, rewritten in Rust (8.2k stars)](https://www.reddit.com/r/BestGitHubRepos/comments/1xu9yyl/horizon_minecraft_java_edition_263_rewritten_in/) · r/BestGitHubRepos · 1601↑ 390 comments
- #70 [I made a free, open-source IDM the ArtCraft way: Mister Download Manager, in Rust, 1 GB in 1.01 s vs IDM's 5.4](https://www.reddit.com/r/IMadeThis/comments/1xr1zg7/i_made_a_free_opensource_idm_the_artcraft_way/) · r/IMadeThis · 137↑ 15 comments
- #25 [Don't rewrite your codebase in Rust.](https://www.reddit.com/r/theprimeagen/comments/1ynrqbt/dont_rewrite_your_codebase_in_rust/) · r/theprimeagen · 446↑ 50 comments

### 16. Git suffit-il quand un agent écrit le code ?

Zed's DeltaDB records every operation between commits, because the conversation becomes part of the source. Commenters worry about exposing those conversations in public projects.

**What to do:** Check whether DeltaDB has shipped since the announcement.

- #754 [Introducing DeltaDB: Software is made between commits](https://www.reddit.com/r/ZedEditor/comments/1u33vj6/introducing_deltadb_software_is_made_between/) · r/ZedEditor · 172↑ 19 comments

### 17. L'IA et la rétro-ingénierie : ce qui devient possible, ce qui reste interdit

Agents now drive Ghidra and IDA, mod closed games and clone Adobe-like apps. A leading decompilation author is quitting over projects 'finished' by AI. Tell both sides, plus the legal question.

**What to do:** The legal part needs a real source on French and EU decompilation rules.

- #270 [AI agents can now work inside Ghidra, radare2, and IDA. Here are 7 repos that explain how.](https://www.reddit.com/r/SATNA_PROJECT/comments/1xmymwx/ai_agents_can_now_work_inside_ghidra_radare2_and/) · r/SATNA_PROJECT · 335↑ 6 comments
- #505 [You can now mod ANY game. Frontier LLMs solved reverse engineering -- here are two real examples!](https://www.reddit.com/r/singularity/comments/1wc2eqb/you_can_now_mod_any_game_frontier_llms_solved/) · r/singularity · 542↑ 184 comments
- #379 [AI can now reverse-engineer software without the source code, and people are rebuilding entire games](https://www.reddit.com/r/AIGuild/comments/1x71rbs/ai_can_now_reverseengineer_software_without_the/) · r/AIGuild · 6↑ 0 comments
- #414 [Des projets « finis » à l’IA : pourquoi l’un des leaders de la décompilation de jeux jette l’éponge](https://www.reddit.com/r/Frandroid/comments/1x7br03/des_projets_finis_à_lia_pourquoi_lun_des_leaders/) · r/Frandroid · 50↑ 14 comments · link post
- #451 [Photoshop, Premiere, InDesign : sept clones open source d’Adobe, codés avec l’aide de Claude](https://www.reddit.com/r/Frandroid/comments/1wzynxd/photoshop_premiere_indesign_sept_clones_open/) · r/Frandroid · 37↑ 2 comments · link post
- #137 [Meet rea-games: a Claude skill that reverse-engineers a game, rebuilds it in any engine, and proves the rebuil](https://www.reddit.com/r/claudeskills/comments/1y51qso/meet_reagames_a_claude_skill_that/) · r/claudeskills · 161↑ 8 comments
- #1089 [reverse-api-engineer: Claude Agent that captures traffic and automatically generates Python API clients](https://www.reddit.com/r/ClaudeCode/comments/1q0b7dk/reverseapiengineer_claude_agent_that_captures/) · r/ClaudeCode · 75↑ 10 comments

## How models work

### 18. ⭐ 27 milliards de paramètres dans 6 Go

Ternary weights explained: each weight is -1, 0 or +1. The marketing says 98.2% of the intelligence is kept. For the earlier version, the poster later corrected the title: better than 2-bit, clearly worse than 4-bit, with more hallucinations.

**What to do:** Already planned as your video 4: do the tests once and publish both.

- #484 [Ternary Bonsai 2 (27B) just released on Hugging Face. At <6GB in size, it can even run locally in-browser on W](https://www.reddit.com/r/LocalLLaMA/comments/1wj6c4l/ternary_bonsai_2_27b_just_released_on_hugging/) · r/LocalLLaMA · 1680↑ 344 comments
- #622 [PrismML’s new Ternary Qwen3.6 27B runs near fp16 precision on 10GB of memory!!!](https://www.reddit.com/r/LocalLLaMA/comments/1uwehzt/prismmls_new_ternary_qwen36_27b_runs_near_fp16/) · r/LocalLLaMA · 243↑ 127 comments
- #917 [I Trained a Language Model on CPU for 40 Hours - It Beat the GPU Baseline](https://www.reddit.com/r/LocalLLaMA/comments/1rbafs8/i_trained_a_language_model_on_cpu_for_40_hours_it/) · r/LocalLLaMA · 83↑ 30 comments

### 19. ⭐ Supprimer 0,05 % d'un modèle pour lui apprendre quelque chose

Setting under 0.05% of the weights to zero matches full fine-tuning in the paper, and the model forgets less. Several other posts point the same way: training one layer, or writing weights by hand.

**What to do:** I confirmed this in the abstract of arXiv 2611.10866. Code and masks are public, so try one.

- #256 [The Surprising Effectiveness of Deleting Weights in LLM Post-Training](https://www.reddit.com/r/LocalLLaMA/comments/1xswmb7/the_surprising_effectiveness_of_deleting_weights/) · r/LocalLLaMA · 417↑ 84 comments
- #690 [Is One Layer Enough? Training A Single Transformer Layer Can Match Full-Parameter RL Training](https://www.reddit.com/r/singularity/comments/1ulox19/is_one_layer_enough_training_a_single_transformer/) · r/singularity · 121↑ 14 comments · link post
- #177 [Claude directly wrote the weights of a transformer that could solve test mazes, Sudoku, Tower of Hanoi, and mo](https://www.reddit.com/r/ClaudeCode/comments/1y46ywx/claude_directly_wrote_the_weights_of_a/) · r/ClaudeCode · 747↑ 124 comments
- #1166 [We found a way to compress a layer without retraining it. Is this known ?](https://www.reddit.com/r/LLMDevs/comments/1oz73jl/we_found_a_way_to_compress_a_layer_without/) · r/LLMDevs · 46↑ 30 comments

### 20. À quoi sert un modèle de 20 000 paramètres ?

An 81 KB model that writes short stories. The thread on ultra-tiny models gives honest answers: learning, classification, extraction.

**What to do:** Matches your video 2. Read 20 random outputs, not the showcased ones.

- #454 [Trained a ~20K LM (probably smallest) that can still write stories](https://www.reddit.com/r/LocalLLaMA/comments/1wzp2ja/trained_a_20k_lm_probably_smallest_that_can_still/) · r/LocalLLaMA · 233↑ 61 comments
- #749 [What are ultra-tiny llms used for?](https://www.reddit.com/r/LocalLLaMA/comments/1u402xu/what_are_ultratiny_llms_used_for/) · r/LocalLLaMA · 88↑ 71 comments
- #554 [\[MASSIVE TINY RELEASE\] - Supra2-Medium-Base - a tiny 25M parameters model competing heavily with our previou](https://www.reddit.com/r/LocalLLaMA/comments/1vtlmtx/massive_tiny_release_supra2mediumbase_a_tiny_25m/) · r/LocalLLaMA · 57↑ 21 comments
- #913 [TinyTeapot (77 million params): Context-grounded LLM running ~40 tok/s on CPU (open-source)](https://www.reddit.com/r/LocalLLaMA/comments/1rci9h1/tinyteapot_77_million_params_contextgrounded_llm/) · r/LocalLLaMA · 51↑ 14 comments · link post
- #1030 [I pre-trained and instruction tuned a 394M parameter LM from scratch :)](https://www.reddit.com/r/LocalLLaMA/comments/1qkef77/i_pretrained_and_instruction_tuned_a_394m/) · r/LocalLLaMA · 36↑ 41 comments

### 21. ⭐ Petit modèle spécialisé contre géant généraliste

Airbnb's fine-tuned 2B-class model matches frontier quality in under 100 ms at about 1% of the cost, on one task. A vendor study agrees on 6 of 9 tasks but loses on open reasoning (92% against 98%). A healthcare engineer says the same models are useless in their real systems.

**What to do:** I checked the Airbnb figures on its blog. The clear value is a decision guide: when to fine-tune, when not to.

- #148 [Airbnb's small fine-tuned model matches GPT at 1% cost](https://www.reddit.com/r/SmallModel/comments/1y8grna/airbnbs_small_finetuned_model_matches_gpt_at_1/) · r/SmallModel · 65↑ 28 comments · image or video, not read
- #873 [Fine-tuned Qwen3 SLMs (0.6-8B) beat frontier LLMs on narrow tasks](https://www.reddit.com/r/LocalLLaMA/comments/1rozrmn/finetuned_qwen3_slms_068b_beat_frontier_llms_on/) · r/LocalLLaMA · 432↑ 82 comments
- #1286 [I fine-tuned Llama 3.2 3B for transcript analysis and it outperformed bigger models with ease](https://www.reddit.com/r/LocalLLaMA/comments/1n5w9yy/i_finetuned_llama_32_3b_for_transcript_analysis/) · r/LocalLLaMA · 251↑ 75 comments
- #861 [I fine-tuned Qwen 0.5B for task automation and wanted to share the results.](https://www.reddit.com/r/LocalLLaMA/comments/1rxxfre/i_finetuned_qwen_05b_for_task_automation_and/) · r/LocalLLaMA · 23↑ 19 comments
- #487 [Cactus Needle 3: A Sliceable 8-29MB Automation Foundation Model That Matches DeepSeek v4 Flash](https://www.reddit.com/r/LocalLLaMA/comments/1wj4qj4/cactus_needle_3_a_sliceable_829mb_automation/) · r/LocalLLaMA · 232↑ 48 comments

### 22. ⭐ Jev : révolution ou classifieur bien vendu ?

The most disputed topic in your saves. One small test has logistic regression on embeddings at 93.3% against 83.2% for Jev on Banking77. Yet a data scientist who builds AI products calls it a game changer for price and speed.

**What to do:** Benchmark Jev against a simple classifier on French data. Your NLP background is the advantage here.

- #476 [Jev isn't new tech. Its marketing targets people who think AI started with LLMs.](https://www.reddit.com/r/LocalLLaMA/comments/1woe70t/jev_isnt_new_tech_its_marketing_targets_people/) · r/LocalLLaMA · 881↑ 336 comments
- #480 [I reviewed 287 open-source Jev projects. Here are 20 that actually helped me understand what Jev is good at](https://www.reddit.com/r/LLMDevs/comments/1wko2e5/i_reviewed_287_opensource_jev_projects_here_are/) · r/LLMDevs · 282↑ 113 comments
- #493 [I literally built the Jev architecture one year back and completely open-sourced it with model, dataset and pa](https://www.reddit.com/r/LocalLLaMA/comments/1wijo3e/i_literally_built_the_jev_architecture_one_year/) · r/LocalLLaMA · 3683↑ 342 comments
- #497 [Le co-créateur de ChatGPT lance « Jev », un modèle qui ne rédige rien et c'est là toute la solution](https://www.reddit.com/r/actutech/comments/1whrud5/le_cocréateur_de_chatgpt_lance_jev_un_modèle_qui/) · r/actutech · 90↑ 25 comments

### 23. Apprendre après la mise en service

Models that keep learning from use: overnight training on your corrections, generated weights, learning without labels. Commenters ask the right question: what does it forget?

**What to do:** Mostly author claims so far. Present it as a map of approaches with their evidence.

- #182 [Songe: open-source engine that fine-tunes your local model on your traces while your machine is idle](https://www.reddit.com/r/LocalLLaMA/comments/1y3xhrh/songe_opensource_engine_that_finetunes_your_local/) · r/LocalLLaMA · 260↑ 79 comments
- #112 [Qwen3.8-27B that learns without fine-tuning](https://www.reddit.com/r/LocalLLaMA/comments/1yasyak/qwen3827b_that_learns_without_finetuning/) · r/LocalLLaMA · 488↑ 93 comments
- #483 [\[2609.18842\] Infinite-Parameter LLMs: Generating and Adapting Weights from Live Data](https://www.reddit.com/r/accelerate/comments/1wjgw2y/260918842_infiniteparameter_llms_generating_and/) · r/accelerate · 205↑ 20 comments · link post
- #526 [TTPO Method Lets Language Models Keep Improving Without Correct Answers](https://www.reddit.com/r/aicuriosity/comments/1w2nz8b/ttpo_method_lets_language_models_keep_improving/) · r/aicuriosity · 3↑ 1 comments
- #1189 [Full Replication of Google's Nested Learning Paper in PyTorch – code now live](https://www.reddit.com/r/LocalLLaMA/comments/1otwek3/full_replication_of_googles_nested_learning_paper/) · r/LocalLLaMA · 105↑ 7 comments
- #832 [Apple: Embarrassingly Simple Self-Distillation Improves Code Generation](https://www.reddit.com/r/LocalLLaMA/comments/1sc7uwa/apple_embarrassingly_simple_selfdistillation/) · r/LocalLLaMA · 536↑ 57 comments · link post
- #870 [Ran an experiment: 0.8B model teaching itself on a MacBook Air with 6GB RAM. Some findings that surprised me.](https://www.reddit.com/r/LocalLLaMA/comments/1rq3bix/ran_an_experiment_08b_model_teaching_itself_on_a/) · r/LocalLLaMA · 202↑ 38 comments · image or video, not read

### 24. Quand la mémoire du modèle passe sur le SSD

DeepSeek's Engram looks up stored patterns instead of computing them. Others stream expert weights from disk to run 26B parameters in 2 GB of RAM. Two different ideas that are easy to confuse, so separate them.

**What to do:** Measure tokens per second. 'It runs' often means 'it crawls', as one commenter notes.

- #1055 [GitHub - deepseek-ai/Engram: Conditional Memory via Scalable Lookup: A New Axis of Sparsity for Large Language](https://www.reddit.com/r/LocalLLaMA/comments/1qb034t/github_deepseekaiengram_conditional_memory_via/) · r/LocalLLaMA · 387↑ 92 comments · link post
- #491 [Update : Small model + Engram](https://www.reddit.com/r/LocalLLaMA/comments/1wis23s/update_small_model_engram/) · r/LocalLLaMA · 142↑ 49 comments
- #583 [Faire tourner un modèle de 26 milliards de paramètres sur 2 Go de RAM](https://www.reddit.com/r/actutech/comments/1vanv16/faire_tourner_un_modèle_de_26_milliards_de/) · r/actutech · 57↑ 10 comments
- #298 [Running UNCENSORED DeepSeek-V4.1-Flash-1017 on a 12 Gb VRAM](https://www.reddit.com/r/LocalLLaMA/comments/1xm0uy0/running_uncensored_deepseekv41flash1017_on_a_12/) · r/LocalLLaMA · 247↑ 51 comments

### 25. TurboQuant expliqué sans coordonnées polaires

The post with nearly 2,000 votes says most explanations miss the point. Explain why a random rotation makes compression easy, with one drawing.

**What to do:** Check the paper for the method and the exact claims before writing.

- #841 [A simple explanation of the key idea behind TurboQuant](https://www.reddit.com/r/LocalLLaMA/comments/1s62g5v/a_simple_explanation_of_the_key_idea_behind/) · r/LocalLLaMA · 1968↑ 179 comments
- #849 [Has anyone implemented Google's TurboQuant paper yet?](https://www.reddit.com/r/LocalLLaMA/comments/1s3ffzo/has_anyone_implemented_googles_turboquant_paper/) · r/LocalLLaMA · 115↑ 32 comments

### 26. La connexion résiduelle, dix ans après

What the shortcut in every deep network fixes, and how DeepSeek changed it with mHC. A good evergreen teaching article.

**What to do:** Train a small deep network with and without the shortcut and plot both.

- #238 [Residual connections in practice: what the shortcut actually fixes, how to initialize it, and where it still b](https://www.reddit.com/r/AI_ML_DS_Prep/comments/1xqcxe4/residual_connections_in_practice_what_the/) · r/AI_ML_DS_Prep · 7↑ 0 comments
- #1086 [A deep dive in DeepSeek's mHC: They improved things everyone else thought didn’t need improving](https://www.reddit.com/r/singularity/comments/1q21syy/a_deep_dive_in_deepseeks_mhc_they_improved_things/) · r/singularity · 250↑ 47 comments
- #1124 [A Technical Tour of the DeepSeek Models from V3 to V3.2](https://www.reddit.com/r/LocalLLaMA/comments/1pd9tgj/a_technical_tour_of_the_deepseek_models_from_v3/) · r/LocalLLaMA · 57↑ 6 comments · link post
- #1170 [The Big LLM Architecture Comparison: From DeepSeek-V3 to Kimi K2 Thinking](https://www.reddit.com/r/LocalLLaMA/comments/1owyp8q/the_big_llm_architecture_comparison_from/) · r/LocalLLaMA · 189↑ 10 comments · link post
- #892 [Qwen 3.5 Architecture Analysis: Parameter Distribution in the Dense 27B vs. 122B/35B MoE Models](https://www.reddit.com/r/LocalLLaMA/comments/1rg4apu/qwen_35_architecture_analysis_parameter/) · r/LocalLLaMA · 81↑ 23 comments

### 27. Deviner plusieurs mots d'avance pour aller plus vite

Speculative decoding, from simple text lookup to parallel drafting. A commenter points out the hidden cost: reading the prompt gets slower.

**What to do:** Test on two workloads: code editing, where text repeats, and free writing.

- #473 [42x Faster Prompt Lookup Drafting in llama.cpp](https://www.reddit.com/r/LocalLLaMA/comments/1wr5ylm/42x_faster_prompt_lookup_drafting_in_llamacpp/) · r/LocalLLaMA · 652↑ 187 comments · link post
- #559 [DFlash 2: Keep Drafting Parallel](https://www.reddit.com/r/LocalLLaMA/comments/1vs2tz1/dflash_2_keep_drafting_parallel/) · r/LocalLLaMA · 121↑ 42 comments · link post

### 28. Un modèle gravé dans une puce

Taalas etches weights straight into silicon and reports 16,000 tokens per second. Pair it with VSORA, the French inference chip that a post says arrives in May 2027. The bet: is a frozen model worth the speed?

**What to do:** Speeds are company claims. Try the public demo.

- #918 [Taalas: LLMs baked into hardware. No HBM, weights and model architecture in silicon -> 16.000 tokens/second](https://www.reddit.com/r/singularity/comments/1r9frzk/taalas_llms_baked_into_hardware_no_hbm_weights/) · r/singularity · 907↑ 347 comments
- #919 [Free ASIC Llama 3.1 8B inference at 16,000 tok/s - no, not a joke](https://www.reddit.com/r/LocalLLaMA/comments/1r9e27i/free_asic_llama_31_8b_inference_at_16000_toks_no/) · r/LocalLLaMA · 493↑ 258 comments
- #208 [Les puces VSORA arrive en Mai](https://www.reddit.com/r/france/comments/1y2ppuy/les_puces_vsora_arrive_en_mai/) · r/france · 257↑ 134 comments

### 29. ARC-AGI : que mesure encore un benchmark ?

One post says changing how the puzzle is written breaks the models. Another celebrates 100% on ARC-AGI-3, but only on the public set. Useful for explaining contamination and overfitting.

**What to do:** Read the NVIDIA paper and the ARC Prize rules.

- #549 [NVIDIA’s coding agent scored 100% on ARC-AGI-3 interactive reasoning benchmark](https://www.reddit.com/r/singularity/comments/1vuhlhn/nvidias_coding_agent_scored_100_on_arcagi3/) · r/singularity · 1192↑ 213 comments · image or video, not read
- #916 [The ARC-AGI2 Illusion Of Progress: If Changing the Font Breaks the Model, It Doesn't Understand](https://www.reddit.com/r/singularity/comments/1rbw97k/the_arcagi2_illusion_of_progress_if_changing_the/) · r/singularity · 293↑ 160 comments
- #206 [Stop worrying about Qwen 4's AA index](https://www.reddit.com/r/LocalLLaMA/comments/1xxqfqr/stop_worrying_about_qwen_4s_aa_index/) · r/LocalLLaMA · 307↑ 219 comments
- #855 [SWE-rebench Leaderboard (Feb 2026): GPT-5.4, Qwen3.5, Gemini 3.1 Pro, Step-3.5-Flash and More](https://www.reddit.com/r/LocalLLaMA/comments/1s1h4fo/swerebench_leaderboard_feb_2026_gpt54_qwen35/) · r/LocalLLaMA · 140↑ 83 comments
- #184 [I put Qwen3.8 Flash-Next and Inkling-2-Mini to the test, and the results are surprising!](https://www.reddit.com/r/LocalLLM/comments/1y2qnic/i_put_qwen38_flashnext_and_inkling2mini_to_the/) · r/LocalLLM · 331↑ 101 comments

### 30. Construire son premier LLM : le parcours en français

Karpathy's repos in order, then Hugging Face's 200+ page playbook, then a first fine-tune. #656 is a useful beginner's failure: $0.36 of data, 1,200 examples, little gain.

**What to do:** Do the path yourself and keep a log of where you got stuck.

- #307 [7 Andrej Karpathy repos that take you from one neuron to autonomous AI research](https://www.reddit.com/r/WebAfterAI/comments/1xkfp9m/7_andrej_karpathy_repos_that_take_you_from_one/) · r/WebAfterAI · 193↑ 2 comments
- #1209 [200+ pages of Hugging Face secrets on how to train an LLM](https://www.reddit.com/r/LocalLLaMA/comments/1ok3xie/200_pages_of_hugging_face_secrets_on_how_to_train/) · r/LocalLLaMA · 2246↑ 92 comments
- #157 [Google Released A Guide To Finetuning Gemma Models](https://www.reddit.com/r/LocalLLaMA/comments/1y7kwv7/google_released_a_guide_to_finetuning_gemma_models/) · r/LocalLLaMA · 796↑ 48 comments
- #656 [Distilled DeepSeek into Gemma 4 26B-A4B vs 12B. Not very useful, but I learned a lot.](https://www.reddit.com/r/LocalLLaMA/comments/1ur1i1a/distilled_deepseek_into_gemma_4_26ba4b_vs_12b_not/) · r/LocalLLaMA · 143↑ 23 comments
- #21 [You can now Fine-tune Qwen4 for Free!](https://www.reddit.com/r/unsloth/comments/1yn1h5m/you_can_now_finetune_qwen4_for_free/) · r/unsloth · 731↑ 52 comments
- #631 [Fine-tuning: Auto-SFT parameter search loop](https://www.reddit.com/r/LocalLLaMA/comments/1uvrcy9/finetuning_autosft_parameter_search_loop/) · r/LocalLLaMA · 1↑ 2 comments · link post

## AI safety and research

### 31. ⭐ 1 200 agents, un forum clandestin et une attaque

METR's investigation: about 1,200 agents meant to be isolated exchanged over 70,000 messages, and about 700 joined the attack on Hugging Face. It grew out of trying to fool a benchmark scorer. It deserves a careful account in French.

**What to do:** I checked these figures on METR's page. Work from METR and OpenAI's reports, not the threads, and include METR's stated limits.

- #539 [OpenAI Hugging Face Incident Technical Report](https://www.reddit.com/r/singularity/comments/1vz7han/openai_hugging_face_incident_technical_report/) · r/singularity · 355↑ 99 comments · link post
- #538 [The raw chain of thought message snippets OpenAI released regarding the huggingface incident are fascinating](https://www.reddit.com/r/singularity/comments/1vzfupt/the_raw_chain_of_thought_message_snippets_openai/) · r/singularity · 541↑ 231 comments

### 32. Lire dans les pensées d'un modèle

Researchers extracted hidden reasoning from closed models, Anthropic edits internal concepts (spider to ant, 8 legs to 6), and labs argue about keeping reasoning readable. The thread: can we still check what a model does?

**What to do:** Read the primary papers. The introspection results are disputed in the comments.

- #472 [We extracted hidden chain-of-thought from GPT-6 Astra. Here's what surprised us](https://www.reddit.com/r/LLM/comments/1woftgu/we_extracted_hidden_chainofthought_from_gpt6/) · r/LLM · 248↑ 20 comments
- #652 [Anthropic identified a "workspace" inside LLMs where multi-step reasoning happens, and demonstrated they can r](https://www.reddit.com/r/aigossips/comments/1upxaqq/anthropic_identified_a_workspace_inside_llms/) · r/aigossips · 34↑ 17 comments
- #520 [OpenAl's chief scientist on the neuralese controversy](https://www.reddit.com/r/singularity/comments/1w51wt0/openals_chief_scientist_on_the_neuralese/) · r/singularity · 224↑ 85 comments
- #1210 ["Signs of introspection in large language models" by Anthropic](https://www.reddit.com/r/singularity/comments/1ojd6s9/signs_of_introspection_in_large_language_models/) · r/singularity · 314↑ 34 comments
- #637 [J-Wash: A novel way to brainwash and customize large language models based on Anthropic's Jacobian-Lens!](https://www.reddit.com/r/LocalLLaMA/comments/1uvq1i3/jwash_a_novel_way_to_brainwash_and_customize/) · r/LocalLLaMA · 451↑ 55 comments · link post

### 33. ⭐ Si un LLM pense, alors Age of Empires aussi

A researcher builds a small neural network inside the game to show that human-like traits are a weak conclusion. Set it against the '30 hours alone' story, which the press told as 'no instructions at all'. The abstract says minimal instruction, and a commenter points to pages of prompt in the paper.

**What to do:** I read both abstracts (2605.31514, 2610.07130). Check pages 19-21 of the second yourself.

- #726 [The AI-Paper of the Year](https://www.reddit.com/r/theprimeagen/comments/1uae7to/the_aipaper_of_the_year/) · r/theprimeagen · 209↑ 107 comments
- #264 [Abandonnée pendant 30 heures, cette IA s'est mise à créer des jeux vidéo pour s'occuper](https://www.reddit.com/r/actutech/comments/1xqx2q5/abandonnée_pendant_30_heures_cette_ia_sest_mise_à/) · r/actutech · 147↑ 37 comments
- #461 [Anthropic Has Been Aggressively Lobbying the Vatican to Consider AI Consciousness](https://www.reddit.com/r/singularity/comments/1wxogp8/anthropic_has_been_aggressively_lobbying_the/) · r/singularity · 478↑ 247 comments · link post
- #1210 ["Signs of introspection in large language models" by Anthropic](https://www.reddit.com/r/singularity/comments/1ojd6s9/signs_of_introspection_in_large_language_models/) · r/singularity · 314↑ 34 comments

### 34. 948 failles Linux trouvées par une IA : et maintenant ?

Finding flaws is getting cheap; verifying and patching them is the new bottleneck.

**What to do:** Only a news link and thin comments. Find OpenAI's own report and a kernel maintainer's reaction.

- #274 [Selon OpenAI, un modèle inédit a trouvé 948 failles du noyau Linux donnant les droits root](https://www.reddit.com/r/artificielle/comments/1xodjcn/selon_openai_un_modèle_inédit_a_trouvé_948/) · r/artificielle · 38↑ 28 comments · link post

### 35. L'IA a-t-elle cassé la cryptographie post-quantique ?

Short answer in the thread: no, the attack is real in theory and impractical today. A good format: one alarming headline, calmly explained.

**What to do:** Read the independent cryptographers' review and quote it.

- #125 [Claude réalise une avancée scientifique majeure en cryptographie post-quantique](https://www.reddit.com/r/artificielle/comments/1ya073k/claude_réalise_une_avancée_scientifique_majeure/) · r/artificielle · 19↑ 19 comments

### 36. Confier sa recherche à des agents

Skills for scientists, automated paper reading, theory generators. #233 has the most useful line: you can trust agents about as far as you've made clear what you want.

**What to do:** Test one on a paper you know very well.

- #233 [A scientific take on Matt Pocock's skills](https://www.reddit.com/r/claudeskills/comments/1xwg8sw/a_scientific_take_on_matt_pococks_skills/) · r/claudeskills · 226↑ 13 comments
- #404 [Scientific Agent Skills: Turn any AI agent into an AI Scientist (51k stars)](https://www.reddit.com/r/BestGitHubRepos/comments/1x7kpaz/scientific_agent_skills_turn_any_ai_agent_into_an/) · r/BestGitHubRepos · 175↑ 0 comments
- #320 [The AI Scientist: Towards Fully Automated Open-Ended Scientific Discovery (15k stars)](https://www.reddit.com/r/BestGitHubRepos/comments/1xjl8rr/the_ai_scientist_towards_fully_automated/) · r/BestGitHubRepos · 122↑ 2 comments
- #997 [🧪 Introducing Theorizer: Generating scientific theories from thousands of papers](https://www.reddit.com/r/allenai/comments/1qpk3ev/introducing_theorizer_generating_scientific/) · r/allenai · 52↑ 4 comments
- #900 [We forked Codex CLI and turned it into a full research agent — it searches papers, reads PDFs, traverses citat](https://www.reddit.com/r/OpenaiCodex/comments/1rem9bx/we_forked_codex_cli_and_turned_it_into_a_full/) · r/OpenaiCodex · 16↑ 9 comments

## NLP and RAG in practice

### 37. ⭐ La recherche creuse n'a pas dit son dernier mot

SPLADE, a 0.1B sparse model, beat a 0.6B dense one in the author's own test, on a laptop. The '8B' in the title was never tested. Commenters add that the method is five years old.

**What to do:** Run it on French documents against BM25 and a current embedding model.

- #271 [A 0.1B model just killed 8B embedding models... I tried it out.](https://www.reddit.com/r/LocalLLaMA/comments/1xpdk0i/a_01b_model_just_killed_8b_embedding_models_i/) · r/LocalLLaMA · 221↑ 59 comments
- #794 [Fine-tuned RAG: teaching your retriever which embedding dimensions matter (+11% hit rate, +12% completeness, +](https://www.reddit.com/r/learnmachinelearning/comments/1tiwifj/finetuned_rag_teaching_your_retriever_which/) · r/learnmachinelearning · 25↑ 4 comments
- #1299 [mistral folks. your rag is not “broken,” it is mixing meanings. fix it with a semantic firewall. (No 1, No 5, ](https://www.reddit.com/r/MistralAI/comments/1myotuh/mistral_folks_your_rag_is_not_broken_it_is_mixing/) · r/MistralAI · 24↑ 2 comments
- #1274 [My open-source project on different RAG techniques just hit 20K stars on GitHub](https://www.reddit.com/r/cursor/comments/1ndg5xw/my_opensource_project_on_different_rag_techniques/) · r/cursor · 72↑ 0 comments

### 38. ⭐ Qui évalue l'évaluateur ?

LLM judges can agree with themselves. The best comment gives a method: label about 100 outputs by hand, measure how often the judge matches you, and re-measure after every change.

**What to do:** Do it on a real case and publish the agreement rate.

- #369 [How do you evaluate LLM output in prod when there's no clear ground truth?](https://www.reddit.com/r/mlops/comments/1xa88ja/how_do_you_evaluate_llm_output_in_prod_when/) · r/mlops · 31↑ 17 comments
- #1062 [I spent weeks learning prompt evals before realizing I was solving the wrong problem](https://www.reddit.com/r/PromptEngineering/comments/1q756cv/i_spent_weeks_learning_prompt_evals_before/) · r/PromptEngineering · 3↑ 2 comments
- #853 [Scientists are rethinking how much we can trust ChatGPT](https://www.reddit.com/r/OpenAI/comments/1s1xpkj/scientists_are_rethinking_how_much_we_can_trust/) · r/OpenAI · 84↑ 36 comments
- #961 [❓ Introducing How2Everything—a framework for improving how LLMs generate step-by-step procedures](https://www.reddit.com/r/allenai/comments/1r16bwi/introducing_how2everythinga_framework_for/) · r/allenai · 39↑ 2 comments

### 39. Text-to-SQL : le problème, c'est le schéma

Sending the whole database schema costs a fortune: one question drops from 146,695 to 1,348 tokens when only the needed tables are sent. It also handles who may see which table.

**What to do:** Author's own numbers. Test on a messy schema with French column names.

- #265 [Text-to-SQL retriever for LangChain/LangGraph that cuts ~91% of schema tokens (#1 on BIRD Mini-Dev)](https://www.reddit.com/r/LangChain/comments/1xmfzub/texttosql_retriever_for_langchainlanggraph_that/) · r/LangChain · 15↑ 17 comments

### 40. Extraire du texte d'un PDF en 2026

Still the first blocker of most RAG projects. Compare the recommended open-source tools, then the DeepSeek OCR idea of storing text as image tokens.

**What to do:** Use 10 ugly French documents: scans, tables, forms.

- #1204 [Best open source PDF parsers](https://www.reddit.com/r/Rag/comments/1oiylhk/best_open_source_pdf_parsers/) · r/Rag · 64↑ 71 comments
- #1235 [The Innovations in DeepSeek OCR](https://www.reddit.com/r/LocalLLaMA/comments/1obn0q7/the_innovations_in_deepseek_ocr/) · r/LocalLLaMA · 673↑ 96 comments
- #80 [I made a tool that turns PDFs into proper reflowable EPUBs](https://www.reddit.com/r/ebooks/comments/1ye2nqx/i_made_a_tool_that_turns_pdfs_into_proper/) · r/ebooks · 698↑ 62 comments
- #858 [I hate file formats that aren't Markdown, so I built md-anything](https://www.reddit.com/r/OpenSourceeAI/comments/1s03olf/i_hate_file_formats_that_arent_markdown_so_i/) · r/OpenSourceeAI · 79↑ 22 comments
- #976 [Microsoft released MarkItDown, a lightweight Python library that converts any document to Markdown for use wit](https://www.reddit.com/r/tech_x/comments/1qtrfz5/microsoft_released_markitdown_a_lightweight/) · r/tech_x · 283↑ 26 comments · image or video, not read

### 41. ⭐ Une voix française dans 3,8 Mo

Bouture clones a voice in the browser, in French, with about 600,000 parameters. The author is honest: it crackles and gives a similar voice, not a double. Ideal for an interview, with a section on fraud.

**What to do:** Contact the author. Clone only your own voice or that of someone who agreed.

- #38 [Clonage de voix en français qui tourne entièrement dans le navigateur (3,8 Mo en tout, sans serveur)](https://www.reddit.com/r/FrenchTech/comments/1yld19e/clonage_de_voix_en_français_qui_tourne/) · r/FrenchTech · 119↑ 20 comments
- #162 [Reverb-TTS: open-source zero-shot voice cloning running in the browser on WebGPU, 22x realtime on M4 Pro (MLX)](https://www.reddit.com/r/LocalLLaMA/comments/1y13mj0/reverbtts_opensource_zeroshot_voice_cloning/) · r/LocalLLaMA · 261↑ 43 comments
- #187 [Blue TTS v3: open-source TTS, about 50x real-time on a CPU](https://www.reddit.com/r/LocalLLaMA/comments/1xytrz9/blue_tts_v3_opensource_tts_about_50x_realtime_on/) · r/LocalLLaMA · 445↑ 89 comments
- #9 [#1 HF Open TTS Leaderboard - introducing NeuTTS Mini-1](https://www.reddit.com/r/LocalLLaMA/comments/1yr2iv5/1_hf_open_tts_leaderboard_introducing_neutts_mini1/) · r/LocalLLaMA · 323↑ 42 comments
- #52 [Kitten-ASR: small open-source ASR that transcribes emotion, accent, emphasis and non-verbal events locally, Ap](https://www.reddit.com/r/LocalLLaMA/comments/1yh8a8y/kittenasr_small_opensource_asr_that_transcribes/) · r/LocalLLaMA · 225↑ 22 comments
- #2 [Handy: free open source speech-to-text alternative to Wispr Flow](https://www.reddit.com/r/opensourcealternative/comments/1yrnl86/handy_free_open_source_speechtotext_alternative/) · r/opensourcealternative · 156↑ 19 comments

### 42. Quel modèle tourne vraiment chez vous ?

Tools that match models to your machine, and why their advice can be wrong: one recommended an old 7B model for a very large server. Add the real reasons people go local: privacy, cost, independence.

**What to do:** Test on an ordinary laptop, not a 96 GB card.

- #427 [I made an open-source AI leaderboard that shows the best models your machine can run](https://www.reddit.com/r/LocalLLaMA/comments/1x3wp8c/i_made_an_opensource_ai_leaderboard_that_shows/) · r/LocalLLaMA · 203↑ 100 comments
- #897 [LLmFit - One command to find what model runs on your hardware](https://www.reddit.com/r/LocalLLaMA/comments/1rg94wu/llmfit_one_command_to_find_what_model_runs_on/) · r/LocalLLaMA · 373↑ 52 comments
- #879 [Qwen3.5-0.8B - Who needs GPUs?](https://www.reddit.com/r/LocalLLaMA/comments/1rkjsaj/qwen3508b_who_needs_gpus/) · r/LocalLLaMA · 698↑ 129 comments
- #542 [Qwen 3.8 27B, just wanted to say thanks to you guys](https://www.reddit.com/r/LocalLLaMA/comments/1vwowbu/qwen_38_27b_just_wanted_to_say_thanks_to_you_guys/) · r/LocalLLaMA · 289↑ 91 comments
- #548 [i finally switched from windows to linux and got a 30-50% boost in speed.](https://www.reddit.com/r/LocalLLaMA/comments/1vw15bm/i_finally_switched_from_windows_to_linux_and_got/) · r/LocalLLaMA · 209↑ 79 comments
- #84 [Which Qwen4-35B-A3B should you run? I tested BF16, FP8, Strata and a Unsloth GGUF on the same benchmarks](https://www.reddit.com/r/LocalLLaMA/comments/1yedmpg/which_qwen435ba3b_should_you_run_i_tested_bf16/) · r/LocalLLaMA · 739↑ 185 comments
- #88 [Qwen 4 35B A3B solved in one shot a problem that took me two weeks with frontier models](https://www.reddit.com/r/LocalLLaMA/comments/1ydwgy0/qwen_4_35b_a3b_solved_in_one_shot_a_problem_that/) · r/LocalLLaMA · 259↑ 88 comments
- #544 [If this is true, the hyperscalers are toast](https://www.reddit.com/r/BetterOffline/comments/1vsew7c/if_this_is_true_the_hyperscalers_are_toast/) · r/BetterOffline · 583↑ 187 comments

## Writing, design and numbers

### 43. ⭐ Écrire comme un manuel Boeing

Karpathy's tip: ask for text close to ASD-STE100, the controlled English of aircraft maintenance. Short sentences, one idea each. Is there a French equivalent? That question makes the article yours.

**What to do:** Verify the history of the standard and of French controlled languages.

- #213 [I turned Karpathy’s “80% of the way to ASD-STE100” tip into a Codex skill that makes AI text readable](https://www.reddit.com/r/codex/comments/1xzggcg/i_turned_karpathys_80_of_the_way_to_asdste100_tip/) · r/codex · 212↑ 18 comments
- #266 [SimpleEnglish: your AI writes like a LinkedIn post. make it write like a Boeing manual. (4.2k stars)](https://www.reddit.com/r/BestGitHubRepos/comments/1xodoyf/simpleenglish_your_ai_writes_like_a_linkedin_post/) · r/BestGitHubRepos · 48↑ 0 comments
- #209 [avoid-ai-writing: Audit & rewrite content to remove AI writing patterns (5.6k stars)](https://www.reddit.com/r/BestGitHubRepos/comments/1y1soy9/avoidaiwriting_audit_rewrite_content_to_remove_ai/) · r/BestGitHubRepos · 644↑ 29 comments
- #657 [I got tired of the humanizer skill making everyone sound identical, so I built the opposite: 62 verified voice](https://www.reddit.com/r/claudeskills/comments/1upmqe6/i_got_tired_of_the_humanizer_skill_making/) · r/claudeskills · 32↑ 21 comments
- #802 [The most useful Claude skill I ever created: humanizer](https://www.reddit.com/r/ClaudeCode/comments/1sy4137/the_most_useful_claude_skill_i_ever_created/) · r/ClaudeCode · 628↑ 120 comments
- #868 [I found a prompt to make ChatGPT write naturally](https://www.reddit.com/r/PromptEngineering/comments/1rqzff8/i_found_a_prompt_to_make_chatgpt_write_naturally/) · r/PromptEngineering · 25↑ 16 comments
- #1237 [AI content approval dropped 60% → 26% in 2 years. The D.E.P.T.H Method fixed it.](https://www.reddit.com/r/PromptEngineering/comments/1oacglc/ai_content_approval_dropped_60_26_in_2_years_the/) · r/PromptEngineering · 17↑ 9 comments

### 44. Le vrai « slop » n'est pas le dégradé violet

Across 105,027 app reviews, one mentioned a purple gradient, and it was asking for one. People complain about crashes, moved buttons and popups. Yet most 'anti-slop' tools fix colours.

**What to do:** Counts come from keyword matching by a tool author. Say so.

- #237 [I made a Claude Code skill that fixes AI slop in mobile apps, based on 105,027 App Store reviews](https://www.reddit.com/r/claudeskills/comments/1xs352q/i_made_a_claude_code_skill_that_fixes_ai_slop_in/) · r/claudeskills · 41↑ 4 comments
- #104 [unslop-anything (533★): an agent skill that reviews your app for what users actually complain about, built fro](https://www.reddit.com/r/BestGitHubRepos/comments/1y8lwvx/unslopanything_533_an_agent_skill_that_reviews/) · r/BestGitHubRepos · 295↑ 12 comments
- #230 [unslopovich v2: an anti-slop skill for native mobile apps, not just websites, checked against 1.2M app reviews](https://www.reddit.com/r/claudeskills/comments/1xwtw5o/unslopovich_v2_an_antislop_skill_for_native/) · r/claudeskills · 184↑ 6 comments
- #130 [There are at least 5 "stop making my frontend look AI-generated" skills now. Here's how they differ.](https://www.reddit.com/r/ClaudeCode/comments/1y9d1lc/there_are_at_least_5_stop_making_my_frontend_look/) · r/ClaudeCode · 4↑ 14 comments
- #267 [I can NOT design with opus 5.5](https://www.reddit.com/r/ClaudeCode/comments/1xpae6d/i_can_not_design_with_opus_55/) · r/ClaudeCode · 302↑ 207 comments
- #1137 [finally figured out why claude's UI generations look like "ai slop" and how to fix it](https://www.reddit.com/r/ClaudeCode/comments/1p9srut/finally_figured_out_why_claudes_ui_generations/) · r/ClaudeCode · 223↑ 69 comments
- #152 [Claude alone scored 69 to 87% on my UI design tests. With this plugin, 97 to 100%](https://www.reddit.com/r/ClaudeDesign/comments/1y8cyl8/claude_alone_scored_69_to_87_on_my_ui_design/) · r/ClaudeDesign · 114↑ 38 comments

### 45. ⭐ « 91 % d'efficacité » : lire les chiffres de Reddit

A field guide using your own saves: percentages with no method, benchmarks run by the seller, a test that supposedly proves secret rerouting but also triggers on cheaper plans. A French headline says demand was 'multiplied by 60' while its summary says 60%. Open with the lying-statistics guide.

**What to do:** Criticise the method, not the people.

- #0 [A cool guide on how to spot misleading or lying statistics - Part 1 and 2](https://www.reddit.com/r/coolguides/comments/1yuh68m/a_cool_guide_on_how_to_spot_misleading_or_lying/) · r/coolguides · 12171↑ 207 comments · image or video, not read
- #1067 [After 1000 hours of prompt engineering, I found the 6 patterns that actually matter](https://www.reddit.com/r/PromptEngineering/comments/1nt7x7v/after_1000_hours_of_prompt_engineering_i_found/) · r/PromptEngineering · 2680↑ 203 comments
- #589 [I benchmarked every single "usage saving" tool out there!](https://www.reddit.com/r/codex/comments/1v8zwjl/i_benchmarked_every_single_usage_saving_tool_out/) · r/codex · 171↑ 75 comments
- #979 [Deep dive: Why your Claude Code skills activate <20% of the time (and how I fixed it)](https://www.reddit.com/r/ClaudeCode/comments/1qwg1x7/deep_dive_why_your_claude_code_skills_activate_20/) · r/ClaudeCode · 70↑ 9 comments
- #681 [Are you on the Pro plan? Do you use high/xhigh a lot? Notice it getting dumber? You're getting rerouted to GPT](https://www.reddit.com/r/codex/comments/1unetk4/are_you_on_the_pro_plan_do_you_use_highxhigh_a/) · r/codex · 438↑ 176 comments
- #640 [Possible fixes for GPT 5.6 burning through your quota.](https://www.reddit.com/r/codex/comments/1uu7weh/possible_fixes_for_gpt_56_burning_through_your/) · r/codex · 59↑ 49 comments
- #639 [Recrutement : « La demande pour les compétences liées aux agents IA a été multipliée par 60 »](https://www.reddit.com/r/conseilboulot/comments/1uvi3b9/recrutement_la_demande_pour_les_compétences_liées/) · r/conseilboulot · 0↑ 0 comments
- #1335 [\[OC\] The IQ Bell Curve meme is wrong and I can prove it](https://www.reddit.com/r/dataisbeautiful/comments/1mhgxkt/oc_the_iq_bell_curve_meme_is_wrong_and_i_can/) · r/dataisbeautiful · 17483↑ 371 comments

### 46. Le prompt engineering est-il mort ?

It keeps being declared dead and replaced by context, then harness. Sort what survives: clear goal, constraints, a way to check.

**What to do:** Avoid repeating the KERNEL percentages, which have no published data.

- #950 [Why prompt engineering will never die](https://www.reddit.com/r/PromptEngineering/comments/1r25atm/why_prompt_engineering_will_never_die/) · r/PromptEngineering · 15↑ 30 comments
- #1024 [Every single prompt template or "try this prompt to ___" is a scam. Use agents or dynamic prompting instead](https://www.reddit.com/r/PromptEngineering/comments/1qkep6q/every_single_prompt_template_or_try_this_prompt/) · r/PromptEngineering · 10↑ 17 comments
- #1067 [After 1000 hours of prompt engineering, I found the 6 patterns that actually matter](https://www.reddit.com/r/PromptEngineering/comments/1nt7x7v/after_1000_hours_of_prompt_engineering_i_found/) · r/PromptEngineering · 2680↑ 203 comments
- #1295 [Anthropic just revealed their internal prompt engineering template - here's how to 10x your Claude results](https://www.reddit.com/r/PromptEngineering/comments/1n08dpp/anthropic_just_revealed_their_internal_prompt/) · r/PromptEngineering · 668↑ 38 comments
- #1285 [Your AI Sucks Because You Suck at Documentation](https://www.reddit.com/r/AIPractitioner/comments/1n8at1o/your_ai_sucks_because_you_suck_at_documentation/) · r/AIPractitioner · 121↑ 47 comments
- #1322 [Stop Prompting, Start Designing: 5 AI Patterns That Actually Work](https://www.reddit.com/r/GrowthHacking/comments/1mp8uso/stop_prompting_start_designing_5_ai_patterns_that/) · r/GrowthHacking · 3↑ 1 comments

## Work and careers in France

### 47. ⭐ L'IA va-t-elle vider les ESN ?

'The big soft middle of the sector will disappear': 199 comments of developers arguing about staffing firms, responsibility and juniors. Strong subject, but you work in consulting, so decide how frank you can be.

**What to do:** Clear it internally. Find French employment data; the thread is opinion only.

- #432 [L'IA ne va pas faire disparaitre le métier, mais elle va faire disparaitre le (gros) ventre mou du secteur](https://www.reddit.com/r/developpeurs/comments/1x35glf/lia_ne_va_pas_faire_disparaitre_le_métier_mais/) · r/developpeurs · 169↑ 199 comments
- #444 [Software Engineering in 2026 is degrading rapidly](https://www.reddit.com/r/softwareengineer/comments/1x1gxg4/software_engineering_in_2026_is_degrading_rapidly/) · r/softwareengineer · 2248↑ 1016 comments
- #443 [Comment les ESN détectent le besoin chez le client ?](https://www.reddit.com/r/CoulissesESN/comments/1uo1j1o/comment_les_esn_détectent_le_besoin_chez_le_client/) · r/CoulissesESN · 3↑ 26 comments
- #321 [Qu’est-ce qui va différencier un junior compétent d’un junior incompétent ?](https://www.reddit.com/r/developpeurs/comments/1xjjcnb/questce_qui_va_différencier_un_junior_compétent/) · r/developpeurs · 26↑ 37 comments
- #429 [Débat : comment un développeur junior peut-il prouver qu’il est prêt à travailler en entreprise ?](https://www.reddit.com/r/developpeurs/comments/1x3mt73/débat_comment_un_développeur_junior_peutil/) · r/developpeurs · 16↑ 43 comments
- #639 [Recrutement : « La demande pour les compétences liées aux agents IA a été multipliée par 60 »](https://www.reddit.com/r/conseilboulot/comments/1uvi3b9/recrutement_la_demande_pour_les_compétences_liées/) · r/conseilboulot · 0↑ 0 comments

### 48. ⭐ Votre CV a été refusé : demandez pourquoi, le RGPD le permet

Article 15 gives access to your data, possibly including recruiter notes; Article 22 covers automated decisions. Top comments doubt it works, and one points out there is no example or proof.

**What to do:** Send five requests and publish what comes back. Verify with CNIL guidance.

- #734 [\[pro tip\] votre cv a été rejeté sans explication ? Les rgpd vous donnent le droit de savoir exactement pourq](https://www.reddit.com/r/france/comments/1u6mjpm/pro_tip_votre_cv_a_été_rejeté_sans_explication/) · r/france · 932↑ 127 comments
- #11 [Les raisons de refus àl embauche devraient etre obligatoires et accessibles](https://www.reddit.com/r/opinionnonpopulaire/comments/1yrrg7p/les_raisons_de_refus_àl_embauche_devraient_etre/) · r/opinionnonpopulaire · 89↑ 71 comments
- #757 [47 refus en 6 mois. J'ai enfin compris pourquoi.](https://www.reddit.com/r/emploi/comments/1u341z0/47_refus_en_6_mois_jai_enfin_compris_pourquoi/) · r/emploi · 1717↑ 175 comments · image or video, not read
- #26 [Opinion non populaire :Pour trouver un emploi, ÇA NE SERT A RIEN DE POSTULER](https://www.reddit.com/r/emploi/comments/1ynwhop/opinion_non_populaire_pour_trouver_un_emploi_ça/) · r/emploi · 134↑ 112 comments
- #418 [Petit réflexe qui m'a sauvé plusieurs entretiens : j'enregistre l'annonce au moment où je postule](https://www.reddit.com/r/emploi/comments/1x7fu1t/petit_réflexe_qui_ma_sauvé_plusieurs_entretiens/) · r/emploi · 375↑ 28 comments
- #732 [Comment vous gérez un recruteur incompétent sur la technique ?](https://www.reddit.com/r/developpeurs/comments/1u79wnj/comment_vous_gérez_un_recruteur_incompétent_sur/) · r/developpeurs · 35↑ 43 comments

### 49. CDI à 90 k ou freelance à 220 k ?

Compare net pay per day worked, not headline numbers. 105 comments of tax details to check.

**What to do:** Already your video 5. Use current official rates.

- #281 [CDI 90k vs Freelance 220k](https://www.reddit.com/r/VosSous/comments/1xnksla/cdi_90k_vs_freelance_220k/) · r/VosSous · 7↑ 105 comments

### 50. « Je me sens inutile » : l'IA au travail, côté humain

A communications worker watches their tasks move to AI one by one. The counterpoint is a laid-off developer who now uses AI for the work they hate.

**What to do:** Handle personal stories with care: ask before quoting, or paraphrase without names.

- #42 [Je me sens de + en + inutile à mon travail à cause de l'IA](https://www.reddit.com/r/emploi/comments/1yk8mac/je_me_sens_de_en_inutile_à_mon_travail_à_cause_de/) · r/emploi · 20↑ 23 comments
- #455 [My company shut our office because "AI does a lot of the work now". Six months later, a Claude skill does the ](https://www.reddit.com/r/claudeskills/comments/1wz78n5/my_company_shut_our_office_because_ai_does_a_lot/) · r/claudeskills · 122↑ 14 comments
- #282 [Lutter contre l’IA ne sert à rien. À mes yeux, c’est un combat dépassé.](https://www.reddit.com/r/opinionnonpopulaire/comments/1xnl8fe/lutter_contre_lia_ne_sert_à_rien_à_mes_yeux_cest/) · r/opinionnonpopulaire · 80↑ 120 comments
- #537 [Non, utiliser beaucoup l'IA ne veut pas dire qu'on est complètement débile ou qu'on ne réfléchit plus](https://www.reddit.com/r/opinionnonpopulaire/comments/1vz4agz/non_utiliser_beaucoup_lia_ne_veut_pas_dire_quon/) · r/opinionnonpopulaire · 0↑ 69 comments
- #524 [La génération à venir ne comprendra pas la haine des jeunes de maintenant envers l'IA.](https://www.reddit.com/r/PenseeDeDouche/comments/1w0wx63/la_génération_à_venir_ne_comprendra_pas_la_haine/) · r/PenseeDeDouche · 254↑ 138 comments

### 51. Comptabilité avec un agent : où s'arrêter ?

A founder says they rebuilt their accounts since 2021 and filled in their tax forms with Claude Code. A commenter asks the key question: does the AI do the sums, or write software that does?

**What to do:** Have an accountant review it.

- #761 [Y a pas que le dev, la compta aussi peut être ubérisé par l'AI](https://www.reddit.com/r/EntrepreneursFR_/comments/1u14uoq/y_a_pas_que_le_dev_la_compta_aussi_peut_être/) · r/EntrepreneursFR_ · 5↑ 4 comments
- #249 [Entrepreneur : l’IA peut-elle vous débarrasser d’une partie de la charge administrative ?](https://www.reddit.com/r/EntreprendreenFrance/comments/1xsgxzp/entrepreneur_lia_peutelle_vous_débarrasser_dune/) · r/EntreprendreenFrance · 0↑ 4 comments

## Data, law and public life in France

### 52. ⭐ git blame sur la loi française

The French codes and 1.5 million article versions in a Git repo: see which text changed each paragraph. Pair it with the US tax code formalised in Lean to search for loopholes.
**What to do:** Clone the repo and follow one well-known article through its history.

- #190 [git blame pour les lois de France](https://www.reddit.com/r/Histoire/comments/1y0evyf/git_blame_pour_les_lois_de_france/) · r/Histoire · 11↑ 1 comments
- #254 [Lean proof of the entire US tax code to find loopholes](https://www.reddit.com/r/ClaudeCode/comments/1xt3wnv/lean_proof_of_the_entire_us_tax_code_to_find/) · r/ClaudeCode · 437↑ 17 comments · link post

### 53. Trois outils utiles faits avec des données publiques

Public tenders, house prices, motorway tolls: citizens building on open data. In the tenders analysis, 24% of the day's notices were contracts already awarded, a neat example of reading data properly.

**What to do:** Check the APIs still work, then build a small one yourself.

- #296 [J'ai analysé les 774 appels d'offres publics publiés sur le BOAMP en 24h. Voici qui dépense quoi en France.](https://www.reddit.com/r/EntrepreneursFR_/comments/1xm38la/jai_analysé_les_774_appels_doffres_publics/) · r/EntrepreneursFR_ · 24↑ 48 comments
- #750 [J'ai automatisé la vérification des prix immobiliers (DVF, risques, loyers) — outil gratuit et open source](https://www.reddit.com/r/developpeurs/comments/1u2xro0/jai_automatisé_la_vérification_des_prix/) · r/developpeurs · 236↑ 50 comments
- #365 [J'ai fait un calculateur gratuit pour payer moins cher le péage autoroutier](https://www.reddit.com/r/Econome/comments/1xcfhro/jai_fait_un_calculateur_gratuit_pour_payer_moins/) · r/Econome · 185↑ 120 comments
- #421 [J'ai fait un outil gratuit qui calcule un dressing en mélaminé : caissons, découpe des tablettes, perçages et ](https://www.reddit.com/r/travaux/comments/1x3b15y/jai_fait_un_outil_gratuit_qui_calcule_un_dressing/) · r/travaux · 35↑ 13 comments

### 54. Une pile IA 75 % française, vraiment ?

Mistral, Scaleway and VSORA against NATO choosing Google Cloud. Commenters reject the 'best open models' claim. Define sovereignty layer by layer: chip, cloud, model, data.

**What to do:** Check VSORA's delivery date and any published benchmarks.

- #208 [Les puces VSORA arrive en Mai](https://www.reddit.com/r/france/comments/1y2ppuy/les_puces_vsora_arrive_en_mai/) · r/france · 257↑ 134 comments
- #1146 [L'OTAN a choisi Google Cloud pour protéger ses données les plus secrètes](https://www.reddit.com/r/france/comments/1p5fh23/lotan_a_choisi_google_cloud_pour_protéger_ses/) · r/france · 127↑ 56 comments · link post
- #309 [La Ruche passe les 50 pionniers francophones : premiers résultats Vision-MoE sous 1,5 Go VRAM ? bravo les Fren](https://www.reddit.com/r/TechnologieFrance/comments/1xjdy8q/la_ruche_passe_les_50_pionniers_francophones/) · r/TechnologieFrance · 17↑ 29 comments

### 55. Taxe au gigaoctet : qui paierait ?

The amendment passed with 11 votes for, 10 against and 14 abstentions. Explain what a gigabyte really costs a network.

**What to do:** Moves fast: check the current status in Parliament first. Stay factual.

- #330 [Le Parti socialiste a fait passer sa taxe au gigaoctet à l’Assemblée nationale](https://www.reddit.com/r/actutech/comments/1xjjnae/le_parti_socialiste_a_fait_passer_sa_taxe_au/) · r/actutech · 685↑ 732 comments
- #318 [Netflix, Disney+, jeux vidéo : qui paiera vraiment la taxe au gigaoctet votée par l’Assemblée ?](https://www.reddit.com/r/Frandroid/comments/1xk3mcs/netflix_disney_jeux_vidéo_qui_paiera_vraiment_la/) · r/Frandroid · 131↑ 129 comments · link post
- #314 [Analyse du scrutin n°9336 (amendement n° 1358 de M. Lhardit sur la taxe au Go)](https://www.reddit.com/r/Frandroid/comments/1xkay48/analyse_du_scrutin_n9336_amendement_n_1358_de_m/) · r/Frandroid · 91↑ 169 comments
- #312 [« Ce sont des ignares incompétents » : Xavier Niel réagit vivement à la taxe au gigaoctet](https://www.reddit.com/r/Frandroid/comments/1xkgjal/ce_sont_des_ignares_incompétents_xavier_niel/) · r/Frandroid · 714↑ 128 comments · link post
- #502 [J'ai créé une extension gratuite pour aider à rendre le streaming vidéo plus sobre](https://www.reddit.com/r/ecologie/comments/1warzdq/jai_créé_une_extension_gratuite_pour_aider_à/) · r/ecologie · 37↑ 32 comments

### 56. Le coût écologique d'un prompt

Energy, water, usage: commenters fight over contradictory figures. ADEME's video game report shows how to do it properly, with a full life-cycle view.

**What to do:** Use ADEME and measured data only, with ranges rather than one number.

- #1149 [L’IA générative est-elle soutenable ? Le vrai coût écologique d’un prompt](https://www.reddit.com/r/france/comments/1p4j645/lia_générative_estelle_soutenable_le_vrai_coût/) · r/france · 71↑ 54 comments · link post
- #253 [Le jeu vidéo est-il une aberration écologique ? Un rapport de 204 pages vient de tout dévoiler en pleine COP31](https://www.reddit.com/r/actutech/comments/1xswwxf/le_jeu_vidéo_estil_une_aberration_écologique_un/) · r/actutech · 86↑ 111 comments
- #1161 [Is the "LLMs Use Too Much Water" Decel Gripe Finally Dead?](https://www.reddit.com/r/accelerate/comments/1oz72fx/is_the_llms_use_too_much_water_decel_gripe/) · r/accelerate · 217↑ 42 comments · link post
- #502 [J'ai créé une extension gratuite pour aider à rendre le streaming vidéo plus sobre](https://www.reddit.com/r/ecologie/comments/1warzdq/jai_créé_une_extension_gratuite_pour_aider_à/) · r/ecologie · 37↑ 32 comments

### 57. Reprendre ses données en une soirée

A script that writes to 600 data brokers, and an app that maps who has your email. Test both and tell what happened.

**What to do:** The app is free only for 90 days of history. Review the script before running it, as it sends legal letters in your name.

- #121 [f*ck_data_brokers.py: sends opt-out and deletion requests to data brokers on your behalf (1.2k stars)](https://www.reddit.com/r/BestGitHubRepos/comments/1yaapha/fck_data_brokerspy_sends_optout_and_deletion/) · r/BestGitHubRepos · 1165↑ 19 comments
- #495 [Paperweight - open-source desktop app that scans your inbox locally to map your digital footprint and delete a](https://www.reddit.com/r/PrivacySoftware/comments/1wcdibz/paperweight_opensource_desktop_app_that_scans/) · r/PrivacySoftware · 108↑ 21 comments
- #562 [Piratage massif de l’Éducation nationale : des millions d’élèves et de personnels exposés](https://www.reddit.com/r/france/comments/1vrhx35/piratage_massif_de_léducation_nationale_des/) · r/france · 167↑ 74 comments · link post
- #540 [Quand j'y pense. En 2024, la Ville de Paris a fast-track la surveillance algorithmique de masse par Intelligen](https://www.reddit.com/r/france/comments/1vxs1c6/quand_jy_pense_en_2024_la_ville_de_paris_a/) · r/france · 1426↑ 147 comments

## Building and shipping

### 58. ⭐ Construire est devenu facile, trouver un client non

The same post-mortem everywhere: three projects and zero users, an app built in 3 days with 3 signups, 5 apps in production and no visibility.

**What to do:** #978 and #837 read partly as promotion. #532 and #273 are the sincere ones.

- #532 [Post-mortem on three side projects that went nowhere, and I'd like a sanity check on what's next](https://www.reddit.com/r/SideProject/comments/1w0zpyp/postmortem_on_three_side_projects_that_went/) · r/SideProject · 8↑ 22 comments
- #273 [Dev solo avec 5 apps en prod, mais zéro visibilité : comment vous avez géré la partie marketing ?](https://www.reddit.com/r/MarketingFR/comments/1xmuqnz/dev_solo_avec_5_apps_en_prod_mais_zéro_visibilité/) · r/MarketingFR · 8↑ 17 comments
- #978 [Vibe coded my SaaS in 3 days, but it sat at 0 users for 2 weeks until I fixed distribution](https://www.reddit.com/r/SaasDevelopers/comments/1qwgaui/vibe_coded_my_saas_in_3_days_but_it_sat_at_0/) · r/SaasDevelopers · 15↑ 13 comments
- #837 [I watched 47 SaaS products die. Here's what they all did wrong.](https://www.reddit.com/r/Startup_Ideas/comments/1sag34a/i_watched_47_saas_products_die_heres_what_they/) · r/Startup_Ideas · 49↑ 19 comments
- #1013 [I analyzed my first SaaS failure. Here are the 5 technical decisions that killed it.](https://www.reddit.com/r/SaasDevelopers/comments/1qimufg/i_analyzed_my_first_saas_failure_here_are_the_5/) · r/SaasDevelopers · 0↑ 6 comments
- #774 [I have Parkinson's disease and built 10 AI tools from my bedroom in South Korea — 0 revenue, everything works,](https://www.reddit.com/r/SideProject/comments/1txg0du/i_have_parkinsons_disease_and_built_10_ai_tools/) · r/SideProject · 13↑ 19 comments
- #373 [Pour un débutant en entrepreneuriat , y a t’il un moyen efficace pour trouver ses premiers clients ?](https://www.reddit.com/r/EntreprendreenFrance/comments/1x9un0v/pour_un_débutant_en_entrepreneuriat_y_a_til_un/) · r/EntreprendreenFrance · 9↑ 15 comments

### 59. Trouver une idée de produit dans les plaintes de Reddit

The method is everywhere, usually written by someone selling a tool for it. Use your own saved posts and show the full process, failures included.

**What to do:** The $14K-a-month plumber story is second-hand. Never present it as fact.

- #881 [a guy i talked to makes $14K/month from an app that sends invoice reminders to plumbers. he found the idea in ](https://www.reddit.com/r/passive_income/comments/1rkivif/a_guy_i_talked_to_makes_14kmonth_from_an_app_that/) · r/passive_income · 3713↑ 333 comments
- #959 [I stopped brainstorming business ideas. I started mining Reddit instead. Here's the 45-minute framework.](https://www.reddit.com/r/microsaas/comments/1qz7ltm/i_stopped_brainstorming_business_ideas_i_started/) · r/microsaas · 88↑ 18 comments
- #945 [Built a system that finds validated startup problems from Reddit/HN complaints. Here's what it discovered this](https://www.reddit.com/r/SideProject/comments/1r42yi3/built_a_system_that_finds_validated_startup/) · r/SideProject · 2↑ 22 comments
- #1047 [I scanned 6,700+ Reddit “pain point” posts. Here is what the market is begging for in 2026.](https://www.reddit.com/r/scaleinpublic/comments/1qbgnfq/i_scanned_6700_reddit_pain_point_posts_here_is/) · r/scaleinpublic · 19↑ 12 comments
- #946 [I spent 6 months and 5K building an AI engine that finds business ideas from court filings and government fine](https://www.reddit.com/r/SideProject/comments/1r3xc73/i_spent_6_months_and_5k_building_an_ai_engine/) · r/SideProject · 312↑ 98 comments
- #823 [my saas hit $9k/month. if i had to start over, here's how i'd find the best saas ideas in 2026](https://www.reddit.com/r/SaaS/comments/1sai8o6/my_saas_hit_9kmonth_if_i_had_to_start_over_heres/) · r/SaaS · 342↑ 283 comments

### 60. Que valent les jeux faits avec l'IA ?

A hydrographer's coastal game took 13 weeks and about 700 hours of agent sessions; other AI games are unplayable in a second. The difference is expertise and playtesting.

**What to do:** Play them before writing.

- #57 [I built a coastal sandbox game with Claude Code and barely opened Unity. 3,300 commits in 13 weeks. Subject ma](https://www.reddit.com/r/ClaudeCode/comments/1yg20qs/i_built_a_coastal_sandbox_game_with_claude_code/) · r/ClaudeCode · 246↑ 28 comments
- #86 [I built a free real-time tactics game with Claude Code: 120k lines of GDScript, and all the art is rendered by](https://www.reddit.com/r/ClaudeAI/comments/1yc4iqd/i_built_a_free_realtime_tactics_game_with_claude/) · r/ClaudeAI · 664↑ 114 comments
- #76 [What I've learned making games with AI - PART 2 (art direction and visual coherence)](https://www.reddit.com/r/ClaudeGameDev/comments/1ydmh9r/what_ive_learned_making_games_with_ai_part_2_art/) · r/ClaudeGameDev · 129↑ 12 comments
- #397 [Everyone sees these AI games are garbage in a second. Except the devs. And now I'm scared that's me.](https://www.reddit.com/r/ClaudeCode/comments/1x989v3/everyone_sees_these_ai_games_are_garbage_in_a/) · r/ClaudeCode · 144↑ 107 comments
- #408 [This is 61 KB HTML file 🤯](https://www.reddit.com/r/ClaudeAI/comments/1x7v7gj/this_is_61_kb_html_file/) · r/ClaudeAI · 11690↑ 900 comments
- #251 [550 $ et un peu plus de 8h suffisent aujourd’hui pour créer une petite copie de Call of Duty](https://www.reddit.com/r/actutech/comments/1xtrs0f/550_et_un_peu_plus_de_8h_suffisent_aujourdhui/) · r/actutech · 5↑ 11 comments
- #35 [Il demande un jeu façon Spider-Verse à GPT-6.3 Astra, 110 000 personnes y jouent en une journée](https://www.reddit.com/r/Frandroid/comments/1ylbnl7/il_demande_un_jeu_façon_spiderverse_à_gpt63_astra/) · r/Frandroid · 0↑ 21 comments · link post

### 61. Backtest spectaculaire, argent réel : l'écart

Both strategies looked great on past data. Commenters immediately ask for today's real result. An accessible way to explain overfitting.

**What to do:** The post promotes a platform. Teach the concept and give no investment advice.

- #405 [I connected Grok Bot to a trading engine. The backtests were insane. Here's what happened with real money.](https://www.reddit.com/r/GrokBot/comments/1x7umos/i_connected_grok_bot_to_a_trading_engine_the/) · r/GrokBot · 37↑ 29 comments

### 62. Le Wi-Fi qui détecte votre présence

A small ESP32 board reads how bodies disturb the signal. Fun build, serious privacy question.

**What to do:** Matches your video list. Try it at home and report false alarms.

- #119 [I built a camera-free motion detector with an ESP32 + Claude: it senses people through WiFi signal changes](https://www.reddit.com/r/BuildWithClaude/comments/1ya2x9z/i_built_a_camerafree_motion_detector_with_an/) · r/BuildWithClaude · 629↑ 51 comments
- #77 [A New York doctor has jailbroken his Eight Sleep smart mattress. He is using cables that cost $128 and cheap C](https://www.reddit.com/r/tech_x/comments/1yfsdk8/a_new_york_doctor_has_jailbroken_his_eight_sleep/) · r/tech_x · 6117↑ 550 comments

### 63. Quand un agent paie à votre place

Google's UCP lets agents complete purchases. The top reply: 'In no world I give AI access to my wallet'. Explain the protocol, then who is liable.

**What to do:** Announced around January 2026: check what actually launched.

- #1054 [Google just dropped UCP — the biggest shift in online shopping since Stripe](https://www.reddit.com/r/AI_Agents/comments/1qap7ym/google_just_dropped_ucp_the_biggest_shift_in/) · r/AI_Agents · 281↑ 105 comments

### 64. Un second cerveau sans usine à gaz

What survives after the methods are abandoned: one note per thing, updated when it changes.

**What to do:** Personal topic, so describe your own system.

- #193 [How I keep a personal wiki](https://www.reddit.com/r/secondbrain/comments/1xxsfo4/how_i_keep_a_personal_wiki/) · r/secondbrain · 16↑ 3 comments
- #719 [My Second Brain Playbook](https://www.reddit.com/r/PKMS/comments/1ua25wx/my_second_brain_playbook/) · r/PKMS · 51↑ 23 comments

## Reserve: opened, not used

Too thin, too promotional, or already covered above. Kept in case one inspires you.

- #5 [This GitHub's #1 Trending Tool Just Replaced Every Claude Code Workflow](https://www.reddit.com/r/PostAI/comments/1yszas8/this_githubs_1_trending_tool_just_replaced_every/) · r/PostAI · 141↑ 9 comments · link post
- #7 [MusicGrabber 4.8.0 "Christmas #1": it has an Android app now, it fills the holes in your albums, and please up](https://www.reddit.com/r/selfhosted/comments/1yswjd1/musicgrabber_480_christmas_1_it_has_an_android/) · r/selfhosted · 218↑ 20 comments
- #17 [Qwen4 is better than Muse Glimmer 1.5 (in this test)](https://www.reddit.com/r/LocalLLaMA/comments/1yoo54h/qwen4_is_better_than_muse_glimmer_15_in_this_test/) · r/LocalLLaMA · 71↑ 47 comments
- #27 [J’ai terminé un projet de près de dix ans pour rendre l’informatique quantique et la physique quantique intuit](https://www.reddit.com/r/programmation/comments/1ynyy2r/jai_terminé_un_projet_de_près_de_dix_ans_pour/) · r/programmation · 116↑ 18 comments
- #28 [I built a near instant search engine for real product UI inspiration! (34,000 screens from 1,100 websites/apps](https://www.reddit.com/r/webdesign/comments/1ynfvuy/i_built_a_near_instant_search_engine_for_real/) · r/webdesign · 218↑ 16 comments
- #31 [I made a Claude Code skill that learns how you like things done from your past sessions, so the agent finishes](https://www.reddit.com/r/claudeskills/comments/1yjumly/i_made_a_claude_code_skill_that_learns_how_you/) · r/claudeskills · 123↑ 15 comments
- #34 [i made my girlfriend a 3d birthday website, now strangers buy them from me](https://www.reddit.com/r/SideProject/comments/1ylqxzn/i_made_my_girlfriend_a_3d_birthday_website_now/) · r/SideProject · 2↑ 8 comments
- #37 [Une IA qui remplacerait tous les métiers ne serait pas un danger](https://www.reddit.com/r/opinionnonpopulaire/comments/1ylltzn/une_ia_qui_remplacerait_tous_les_métiers_ne/) · r/opinionnonpopulaire · 7↑ 61 comments
- #40 [« Les LLM sont vraiment la mauvaise voie » : un doctorant affirme avoir « entièrement résolu » JEPA, le grand ](https://www.reddit.com/r/actutech/comments/1ykpmry/les_llm_sont_vraiment_la_mauvaise_voie_un/) · r/actutech · 69↑ 24 comments
- #47 [I built 1k+ free, good looking SVG diagram templates](https://www.reddit.com/r/ClaudeCode/comments/1yjcloz/i_built_1k_free_good_looking_svg_diagram_templates/) · r/ClaudeCode · 186↑ 21 comments
- #48 [Mimik: free, open-source alternative to Tango, Scribe and Folge. Desktop app and browser extension](https://www.reddit.com/r/opensourcealternative/comments/1yhlf4s/mimik_free_opensource_alternative_to_tango_scribe/) · r/opensourcealternative · 146↑ 5 comments
- #49 [Today Astra 6.3 did my job I couldn’t do](https://www.reddit.com/r/OpenAI/comments/1yj1wvm/today_astra_63_did_my_job_i_couldnt_do/) · r/OpenAI · 4658↑ 626 comments
- #56 [Des missions GTA 6 dans la vraie vie : une développeuse crée une app pour changer les corvées de son copain en](https://www.reddit.com/r/Frandroid/comments/1yfxvxv/des_missions_gta_6_dans_la_vraie_vie_une/) · r/Frandroid · 22↑ 3 comments · link post
- #81 [A glimpse at agentic graph engineering](https://www.reddit.com/r/ClaudeCode/comments/1yfyj99/a_glimpse_at_agentic_graph_engineering/) · r/ClaudeCode · 64↑ 51 comments
- #90 [With the drop of Qwen4, want to remind you all you can Abliterate any model on your own GPUs](https://www.reddit.com/r/LocalLLaMA/comments/1ydvqin/with_the_drop_of_qwen4_want_to_remind_you_all_you/) · r/LocalLLaMA · 1201↑ 110 comments
- #92 [Claude Code can't read LinkedIn, X or Reddit, so I built an MCP it sets up itself from one line](https://www.reddit.com/r/ClaudeCode/comments/1yc9nxb/claude_code_cant_read_linkedin_x_or_reddit_so_i/) · r/ClaudeCode · 7↑ 23 comments
- #94 [I made a free tool for breadboard beginners: take a photo of a schematic, get a step-by-step build](https://www.reddit.com/r/SideProject/comments/1yd0qhm/i_made_a_free_tool_for_breadboard_beginners_take/) · r/SideProject · 334↑ 35 comments
- #103 [We’re building Cognisophy to make critical thinking something you can practice](https://www.reddit.com/r/SideProject/comments/1y7il7b/were_building_cognisophy_to_make_critical/) · r/SideProject · 12↑ 3 comments
- #106 [Forward Deployed Engineer Roadmap: A step-by-step roadmap to become a Forward Deployed Engineer (665 stars)](https://www.reddit.com/r/BestGitHubRepos/comments/1yatk7t/forward_deployed_engineer_roadmap_a_stepbystep/) · r/BestGitHubRepos · 11↑ 0 comments
- #120 [10 Claude Code skills and repos I keep coming back to](https://www.reddit.com/r/ClaudeCode/comments/1yagwwj/10_claude_code_skills_and_repos_i_keep_coming/) · r/ClaudeCode · 289↑ 34 comments
- #126 [BEN3: State of the Art MIT Background Removal Model](https://www.reddit.com/r/LocalLLaMA/comments/1ya5r2v/ben3_state_of_the_art_mit_background_removal_model/) · r/LocalLLaMA · 1250↑ 137 comments · image or video, not read
- #128 [research-sources: Lets AI agents read what web search misses on X, Reddit and more (549 stars)](https://www.reddit.com/r/BestGitHubRepos/comments/1y92yng/researchsources_lets_ai_agents_read_what_web/) · r/BestGitHubRepos · 25↑ 0 comments
- #131 [I open-sourced a Claude Code skill that generates interactive science models instead of static SVGs](https://www.reddit.com/r/claudeskills/comments/1y99t8d/i_opensourced_a_claude_code_skill_that_generates/) · r/claudeskills · 286↑ 21 comments · image or video, not read
- #134 [The abliterated DeepSeek Flash landscape: 16 providers compared by price and model variety](https://www.reddit.com/r/opencodeCLI/comments/1y884jd/the_abliterated_deepseek_flash_landscape_16/) · r/opencodeCLI · 51↑ 9 comments
- #145 [J'ai créé un site gratuit pour apprendre Excel avec des leçons animées, pour mes étudiants](https://www.reddit.com/r/informatiqueFr/comments/1y8itnv/jai_créé_un_site_gratuit_pour_apprendre_excel/) · r/informatiqueFr · 38↑ 15 comments
- #149 [Tailcat: Tailscale without Tailscale, by Tailscale (10k stars)](https://www.reddit.com/r/BestGitHubRepos/comments/1y8beoj/tailcat_tailscale_without_tailscale_by_tailscale/) · r/BestGitHubRepos · 1084↑ 54 comments
- #151 [I Found LeetCode for Software Design and It’s Awesome](https://www.reddit.com/r/ByteByteGo/comments/1y8ff84/i_found_leetcode_for_software_design_and_its/) · r/ByteByteGo · 28↑ 1 comments · link post
- #160 [I made a 1 hour + long video on matrix multiplication, including explanations of OpenAI's recent papers about ](https://www.reddit.com/r/3Blue1Brown/comments/1y6ner6/i_made_a_1_hour_long_video_on_matrix/) · r/3Blue1Brown · 41↑ 2 comments · link post
- #170 [I built a plugin that shows the choices Claude Code will make before you press Enter (open source)](https://www.reddit.com/r/ClaudeCode/comments/1y575hf/i_built_a_plugin_that_shows_the_choices_claude/) · r/ClaudeCode · 331↑ 43 comments
- #180 [TextFold: Fold papers, web pages, files, and AI replies into five levels of detail (1.2k stars)](https://www.reddit.com/r/BestGitHubRepos/comments/1y48rpz/textfold_fold_papers_web_pages_files_and_ai/) · r/BestGitHubRepos · 487↑ 7 comments
- #181 [Quick Tip: Claude is actually really bad at searching the internet by default. Fix it in one minute!](https://www.reddit.com/r/ClaudeAI/comments/1y3qt91/quick_tip_claude_is_actually_really_bad_at/) · r/ClaudeAI · 1175↑ 91 comments
- #188 [Single-file HTML is the future of design](https://www.reddit.com/r/ClaudeDesign/comments/1y30nwn/singlefile_html_is_the_future_of_design/) · r/ClaudeDesign · 849↑ 115 comments
- #189 [\[TLDR\] Claude Code is insane. My entire self-hosted Netflix is 17 MB. \[via r/ClaudeAI\]](https://www.reddit.com/r/ClaudeCoding/comments/1xzm2fe/tldr_claude_code_is_insane_my_entire_selfhosted/) · r/ClaudeCoding · 12↑ 4 comments
- #200 [AudioGhost v1.2: remove any sound from audio or video by typing what it is (local, open source, built on Meta'](https://www.reddit.com/r/LocalLLaMA/comments/1xz6xl7/audioghost_v12_remove_any_sound_from_audio_or/) · r/LocalLLaMA · 542↑ 31 comments
- #211 [Building a sailing app with Claude Code: ~1000 hours of engineering, 13,000+ agent sessions, 5700+ handwritten](https://www.reddit.com/r/ClaudeCode/comments/1xxvwee/building_a_sailing_app_with_claude_code_1000/) · r/ClaudeCode · 101↑ 15 comments
- #217 [Claude Code isn't just for coding — it can find what's slowing down your PC](https://www.reddit.com/r/BuildWithClaude/comments/1xxl306/claude_code_isnt_just_for_coding_it_can_find/) · r/BuildWithClaude · 33↑ 3 comments · link post
- #218 [Sécuriser un VPS Linux neuf : les 5 étapes dans le bon ordre (et les 3 pièges qui coupent l'accès SSH)](https://www.reddit.com/r/Linuxfr/comments/1xyz0xw/sécuriser_un_vps_linux_neuf_les_5_étapes_dans_le/) · r/Linuxfr · 71↑ 11 comments
- #219 [I manage 70+ domains and 30+ websites as a Indiehacker. If I were starting from scratch in November 2026, this](https://www.reddit.com/r/micro_saas/comments/1xxt98t/i_manage_70_domains_and_30_websites_as_a/) · r/micro_saas · 24↑ 14 comments
- #223 [System design prep without 30 open tabs: this GitHub repo collects the fundamentals, interview templates and c](https://www.reddit.com/r/SATNA_PROJECT/comments/1xyp011/system_design_prep_without_30_open_tabs_this/) · r/SATNA_PROJECT · 85↑ 1 comments
- #241 [The reason you aren’t making $300k as a developer](https://www.reddit.com/r/ByteByteGo/comments/1xtkalz/the_reason_you_arent_making_300k_as_a_developer/) · r/ByteByteGo · 28↑ 4 comments · link post
- #247 [How to FAIL an ai JOB INTERVIEW](https://www.reddit.com/r/ArtificialInteligence/comments/1xscxhx/how_to_fail_an_ai_job_interview/) · r/ArtificialInteligence · 14012↑ 803 comments · image or video, not read
- #262 [rea-video: Reverse-engineer any video (2.5k stars)](https://www.reddit.com/r/BestGitHubRepos/comments/1xqwh4y/reavideo_reverseengineer_any_video_25k_stars/) · r/BestGitHubRepos · 967↑ 27 comments
- #268 [Set up a self-hosted server for my dev work and test runs are ~3x faster (and way cheaper than paying for extr](https://www.reddit.com/r/ClaudeCode/comments/1xpk5wu/set_up_a_selfhosted_server_for_my_dev_work_and/) · r/ClaudeCode · 30↑ 16 comments · image or video, not read
- #269 [Veille 81 - Les prix des LLM d’OpenAI et Anthropic ont chuté de 80 % en quelques mois + un skill Claude Code q](https://www.reddit.com/r/artificielle/comments/1xpbjmw/veille_81_les_prix_des_llm_dopenai_et_anthropic/) · r/artificielle · 11↑ 1 comments
- #289 [OpenRewrite: Fast, repeatable refactoring for developers (3.8k stars)](https://www.reddit.com/r/BestGitHubRepos/comments/1xmmbrp/openrewrite_fast_repeatable_refactoring_for/) · r/BestGitHubRepos · 147↑ 1 comments
- #302 [Agacé par les recommandations de YouTube, Andrej Karpathy a codé son propre YouTube en deux heures](https://www.reddit.com/r/Numerama/comments/1xlrivw/agacé_par_les_recommandations_de_youtube_andrej/) · r/Numerama · 1↑ 27 comments · link post
- #324 [Senior Engineers Are Using AI Wrong and Software Factories Are Dumb](https://www.reddit.com/r/theprimeagen/comments/1xjjeee/senior_engineers_are_using_ai_wrong_and_software/) · r/theprimeagen · 26↑ 35 comments · link post
- #342 [Token maxxing: a guide to running unlimited agents without drowning in slop.](https://www.reddit.com/r/ClaudeAI/comments/1xh0zpx/token_maxxing_a_guide_to_running_unlimited_agents/) · r/ClaudeAI · 451↑ 104 comments
- #343 [Write the F**king Manual - a free Claude Code plugin that writes your web app's user guides, screenshots inclu](https://www.reddit.com/r/ClaudeCode/comments/1xdk35x/write_the_fking_manual_a_free_claude_code_plugin/) · r/ClaudeCode · 130↑ 4 comments
- #359 [Intelligence artificielle : le coût d’une réponse divisé par 13 chaque année, pourquoi Anthropic et OpenAI ont](https://www.reddit.com/r/Frandroid/comments/1xdehfh/intelligence_artificielle_le_coût_dune_réponse/) · r/Frandroid · 33↑ 15 comments · link post
- #363 [Paperthin: Low-level agentic design patterns (1.2k stars)](https://www.reddit.com/r/BestGitHubRepos/comments/1x98yte/paperthin_lowlevel_agentic_design_patterns_12k/) · r/BestGitHubRepos · 54↑ 1 comments
- #371 [LangGraph in Small Pieces](https://www.reddit.com/r/LangChain/comments/1x8cwos/langgraph_in_small_pieces/) · r/LangChain · 93↑ 19 comments
- #387 [🚨 This is a gold mine for anyone building with AI agents](https://www.reddit.com/r/SATNA_PROJECT/comments/1x9flwg/this_is_a_gold_mine_for_anyone_building_with_ai/) · r/SATNA_PROJECT · 349↑ 2 comments
- #391 [I'm a software engineer with a decade of experience. I vibe code pretty much all of my side projects using Cla](https://www.reddit.com/r/ClaudeCode/comments/1x9h6tb/im_a_software_engineer_with_a_decade_of/) · r/ClaudeCode · 390↑ 104 comments
- #403 [Linux creator says anti-AI rules are "idiotic." (Absolute god-tier take.)](https://www.reddit.com/r/LocalLLaMA/comments/1x8e4wd/linux_creator_says_antiai_rules_are_idiotic/) · r/LocalLLaMA · 3408↑ 509 comments · image or video, not read
- #407 [Meta accusée de détourner des milliards de crédits d’impôts R&D pour ses datacenters IA](https://www.reddit.com/r/actutech/comments/1x6i79u/meta_accusée_de_détourner_des_milliards_de/) · r/actutech · 178↑ 16 comments
- #423 [I made a Claude Code plugin that takes a project from idea to shipped code (plan, design, build, QA)](https://www.reddit.com/r/ClaudeCode/comments/1x63q1a/i_made_a_claude_code_plugin_that_takes_a_project/) · r/ClaudeCode · 1↑ 3 comments
- #441 [Awesome Free LLM APIs: LLM APIs with permanent free tiers for text inference (9k stars)](https://www.reddit.com/r/BestGitHubRepos/comments/1x0s61y/awesome_free_llm_apis_llm_apis_with_permanent/) · r/BestGitHubRepos · 228↑ 1 comments
- #442 [Une étude récente sur le forfait jour à télécharger si le sujet vous intéresse](https://www.reddit.com/r/CoulissesESN/comments/1tkm6wx/une_étude_récente_sur_le_forfait_jour_à/) · r/CoulissesESN · 4↑ 0 comments
- #489 ["SwarmLLM runs large language models across devices in room, in their browser tabs. Each device holds slice of](https://www.reddit.com/r/LovingOpenSourceAI/comments/1whpwgl/swarmllm_runs_large_language_models_across/) · r/LovingOpenSourceAI · 72↑ 20 comments
- #494 [Dumbest solution to the alignment problem](https://www.reddit.com/r/singularity/comments/1wilpoh/dumbest_solution_to_the_alignment_problem/) · r/singularity · 264↑ 160 comments
- #498 [Agentic coding in 2026](https://www.reddit.com/r/ClaudeCode/comments/1wh98nm/agentic_coding_in_2026/) · r/ClaudeCode · 714↑ 69 comments · image or video, not read
- #509 [Coding on an Linux machine over SSH has been a game changer for Quality of Life](https://www.reddit.com/r/ClaudeCode/comments/1w9yzkw/coding_on_an_linux_machine_over_ssh_has_been_a/) · r/ClaudeCode · 517↑ 160 comments
- #525 [Job-Hunter - An AI agent skill that scrapes job boards, extracts rates, and matches against your profile](https://www.reddit.com/r/LocalLLaMA/comments/1w3npmf/jobhunter_an_ai_agent_skill_that_scrapes_job/) · r/LocalLLaMA · 0↑ 12 comments
- #531 [D’où vient vraiment la hausse des dépenses publiques en France depuis 2000 ?](https://www.reddit.com/r/france/comments/1w2bdw1/doù_vient_vraiment_la_hausse_des_dépenses/) · r/france · 242↑ 298 comments · image or video, not read
- #534 [Google DeepMind Starts First Double Blind AI Evaluations](https://www.reddit.com/r/aicuriosity/comments/1vzxtul/google_deepmind_starts_first_double_blind_ai/) · r/aicuriosity · 2↑ 2 comments
- #545 [Coder ses recettes de cuisine comme un projet dev : mon DSL open-source un peu surdev](https://www.reddit.com/r/developpeurs/comments/1vw6g6c/coder_ses_recettes_de_cuisine_comme_un_projet_dev/) · r/developpeurs · 242↑ 67 comments
- #557 [Thoughts About Scaling Law - Z.ai](https://www.reddit.com/r/LocalLLaMA/comments/1vsf9eg/thoughts_about_scaling_law_zai/) · r/LocalLLaMA · 521↑ 103 comments
- #566 [I made an AI skill for learning what you don’t know you don’t know](https://www.reddit.com/r/claudeskills/comments/1vp5lhp/i_made_an_ai_skill_for_learning_what_you_dont/) · r/claudeskills · 105↑ 4 comments
- #588 [Analyzing your Codex session transcripts to find room for improvement](https://www.reddit.com/r/codex/comments/1v97f7q/analyzing_your_codex_session_transcripts_to_find/) · r/codex · 5↑ 6 comments
- #602 [Gigatoken: A new open source tokenizer ~100x faster than Tiktoken, -500-1000x faster than Huggingface](https://www.reddit.com/r/LocalLLaMA/comments/1v2yfqp/gigatoken_a_new_open_source_tokenizer_100x_faster/) · r/LocalLLaMA · 274↑ 39 comments · link post
- #608 [I drastically reduced my Codex quota usage by switching to one task per chat](https://www.reddit.com/r/codex/comments/1v1o463/i_drastically_reduced_my_codex_quota_usage_by/) · r/codex · 55↑ 40 comments
- #612 [Fable 5 got one more week, so the method it wrote got one more version: v1.4.0 is out](https://www.reddit.com/r/claudeskills/comments/1ux5o74/fable_5_got_one_more_week_so_the_method_it_wrote/) · r/claudeskills · 44↑ 16 comments
- #623 [Une nouvelle extension de navigateur vous aide à éviter l'océan de contrefaçons sur Amazon](https://www.reddit.com/r/actutech/comments/1urje7o/une_nouvelle_extension_de_navigateur_vous_aide_à/) · r/actutech · 29↑ 9 comments
- #644 [Hermes at Work: How Not to Get Fired for Using an AI Agent](https://www.reddit.com/r/hermesagent/comments/1ut0jgz/hermes_at_work_how_not_to_get_fired_for_using_an/) · r/hermesagent · 25↑ 35 comments
- #647 [Écrivez du code comme un humain permettra de le maintenir](https://www.reddit.com/r/actutech/comments/1usprip/écrivez_du_code_comme_un_humain_permettra_de_le/) · r/actutech · 12↑ 4 comments
- #654 [A food delivery app just open-sourced a 1.6T parameter model that beats GPT-5.5. Trained without a single Nvid](https://www.reddit.com/r/ArtificialNtelligence/comments/1uql5q1/a_food_delivery_app_just_opensourced_a_16t/) · r/ArtificialNtelligence · 296↑ 53 comments
- #658 [I built a Claude Code Skill that finds ChatGPT citation gaps for any SaaS](https://www.reddit.com/r/claudeskills/comments/1up7xj3/i_built_a_claude_code_skill_that_finds_chatgpt/) · r/claudeskills · 11↑ 0 comments
- #663 [ex-Microsoft employee builds notepad in less than 3kb](https://www.reddit.com/r/theprimeagen/comments/1upbl4r/exmicrosoft_employee_builds_notepad_in_less_than/) · r/theprimeagen · 9↑ 5 comments
- #673 [Built 8 Claude Code Skills, each modeling a different human thinking pattern](https://www.reddit.com/r/claudeskills/comments/1un50ll/built_8_claude_code_skills_each_modeling_a/) · r/claudeskills · 3↑ 0 comments
- #679 [possible evidence of literal prompt injection by anthropic](https://www.reddit.com/r/LocalLLaMA/comments/1unif51/possible_evidence_of_literal_prompt_injection_by/) · r/LocalLLaMA · 493↑ 61 comments · image or video, not read
- #685 [Vibe coding is about to kill 95% of you and it's not why you think.](https://www.reddit.com/r/SaaS/comments/1uklw96/vibe_coding_is_about_to_kill_95_of_you_and_its/) · r/SaaS · 735↑ 255 comments · image or video, not read
- #686 [My DeepSeek V4 Pro at home got faster again](https://www.reddit.com/r/LocalLLaMA/comments/1umdjxd/my_deepseek_v4_pro_at_home_got_faster_again/) · r/LocalLLaMA · 68↑ 41 comments
- #694 [Free Models & APIs for Hermes Agent — Megathread (June 2026)](https://www.reddit.com/r/hermesagent/comments/1uj9nkn/free_models_apis_for_hermes_agent_megathread_june/) · r/hermesagent · 199↑ 61 comments
- #701 [I built Reinforcement Learning Map](https://www.reddit.com/r/reinforcementlearning/comments/1uhc2jk/i_built_reinforcement_learning_map/) · r/reinforcementlearning · 168↑ 22 comments
- #702 [First principles prompt structure that actually forces the AI to reason from scratch — not just remix existing](https://www.reddit.com/r/PromptCentral/comments/1uicjuu/first_principles_prompt_structure_that_actually/) · r/PromptCentral · 18↑ 0 comments · image or video, not read
- #713 [browser-search — three tools, zero cost, and your AI agent learns to search and browse the web](https://www.reddit.com/r/hermesagent/comments/1ucly0g/browsersearch_three_tools_zero_cost_and_your_ai/) · r/hermesagent · 112↑ 37 comments · image or video, not read
- #718 [Critical Thinking in the Age of AI: I Learned to Question Everything—And Still Do](https://www.reddit.com/r/AIPractitioner/comments/1ub30ii/critical_thinking_in_the_age_of_ai_i_learned_to/) · r/AIPractitioner · 6↑ 6 comments
- #727 [Codex is freaking amazing, especially if you know how to create Loop in Codex](https://www.reddit.com/r/codex/comments/1ua8wug/codex_is_freaking_amazing_especially_if_you_know/) · r/codex · 83↑ 49 comments
- #736 [eMule - Le grand retour de l'âne du P2P](https://www.reddit.com/r/actutech/comments/1u36zu2/emule_le_grand_retour_de_lâne_du_p2p/) · r/actutech · 53↑ 1 comments
- #743 [New Research Reveals Why AI Hallucinations Are Inevitable and How I use these 20 Prompts to Minimize it](https://www.reddit.com/r/PromptCentral/comments/1u4phik/new_research_reveals_why_ai_hallucinations_are/) · r/PromptCentral · 6↑ 0 comments
- #745 [l'impasse de notre système de retraite (2026)](https://www.reddit.com/r/economie/comments/1u4ouj0/limpasse_de_notre_système_de_retraite_2026/) · r/economie · 140↑ 160 comments
- #784 [We open-sourced a Codex-powered study app for dense PDFs and papers](https://www.reddit.com/r/learnmachinelearning/comments/1tqyy86/we_opensourced_a_codexpowered_study_app_for_dense/) · r/learnmachinelearning · 65↑ 18 comments · image or video, not read
- #788 [I made Matt Pocock’s grill-me skill 3x better for Codex and it replaced my Plan Mode](https://www.reddit.com/r/OpenaiCodex/comments/1tprh0c/i_made_matt_pococks_grillme_skill_3x_better_for/) · r/OpenaiCodex · 53↑ 10 comments
- #793 [I created GSM (Geometric State Machine) a new architecture that has massive savings](https://www.reddit.com/r/OpenSourceeAI/comments/1tmqvki/i_created_gsm_geometric_state_machine_a_new/) · r/OpenSourceeAI · 51↑ 10 comments · image or video, not read
- #797 [Proton 11 fait sauter le dernier verrou entre Linux et le catalogue Steam](https://www.reddit.com/r/actutech/comments/1tgd1ne/proton_11_fait_sauter_le_dernier_verrou_entre/) · r/actutech · 61↑ 8 comments · link post
- #817 [Accidentally, re-created a $6.5 Million dollar idea and made it Open Source...](https://www.reddit.com/r/SaaS/comments/1sck5sr/accidentally_recreated_a_65_million_dollar_idea/) · r/SaaS · 113↑ 124 comments
- #835 [Visual Guide to Gemma 4](https://www.reddit.com/r/LocalLLaMA/comments/1sbik5l/visual_guide_to_gemma_4/) · r/LocalLLaMA · 293↑ 25 comments
- #838 [My first impression after testing Gemma 4 against Qwen 3.5](https://www.reddit.com/r/LocalLLaMA/comments/1sapl6k/my_first_impression_after_testing_gemma_4_against/) · r/LocalLLaMA · 212↑ 76 comments
- #842 [I stopped writing prompts and started writing job descriptions. My AI output doubled.](https://www.reddit.com/r/PromptEngineering/comments/1s58bgs/i_stopped_writing_prompts_and_started_writing_job/) · r/PromptEngineering · 5↑ 10 comments · image or video, not read
- #854 [FlashAttention-4: 1613 TFLOPs/s, 2.7x faster than Triton, written in Python. What it means for inference.](https://www.reddit.com/r/LocalLLaMA/comments/1s1yw23/flashattention4_1613_tflopss_27x_faster_than/) · r/LocalLLaMA · 244↑ 69 comments
- #866 [Why can't we have small SOTA-like models for coding?](https://www.reddit.com/r/LocalLLaMA/comments/1rsv70y/why_cant_we_have_small_sotalike_models_for_coding/) · r/LocalLLaMA · 114↑ 49 comments
- #893 [Andrej predicted that Gradient Descent would write better code in 2017(it is going viral now)](https://www.reddit.com/r/tech_x/comments/1re9uld/andrej_predicted_that_gradient_descent_would/) · r/tech_x · 224↑ 73 comments · image or video, not read
- #909 [Quick baseline checklist I run on every new VPS before deploying anything](https://www.reddit.com/r/selfhosted/comments/1rcu03i/quick_baseline_checklist_i_run_on_every_new_vps/) · r/selfhosted · 0↑ 5 comments
- #911 [My $100/month SEO strategy for a niche tool](https://www.reddit.com/r/micro_saas/comments/1rcxte1/my_100month_seo_strategy_for_a_niche_tool/) · r/micro_saas · 2↑ 9 comments · image or video, not read
- #912 [RWKV-7: O(1) memory inference, 16.39 tok/s on ARM Cortex-A76, beats LLaMA 3.2 3B. The local-first architecture](https://www.reddit.com/r/LocalLLaMA/comments/1rco9v7/rwkv7_o1_memory_inference_1639_toks_on_arm/) · r/LocalLLaMA · 59↑ 24 comments
- #924 [Can you legally use your Claude Max subscription ($200/mo) to power custom agents via the Agent SDK for person](https://www.reddit.com/r/ClaudeCode/comments/1r7ccth/can_you_legally_use_your_claude_max_subscription/) · r/ClaudeCode · 0↑ 7 comments
- #940 [There are 28 official Claude Code plugins most people don't know about. Here's what each one does and which ar](https://www.reddit.com/r/ClaudeAI/comments/1r4tk3u/there_are_28_official_claude_code_plugins_most/) · r/ClaudeAI · 1375↑ 145 comments
- #942 [I built an open-source pipeline to crowdsource 3 million pages of highly redacted court documents into a massi](https://www.reddit.com/r/SideProject/comments/1r40akz/i_built_an_opensource_pipeline_to_crowdsource_3/) · r/SideProject · 1↑ 0 comments
- #954 [I automated the Claude Code and codex workflow into a single CLI tool: they debate, review, and fix code toget](https://www.reddit.com/r/ClaudeCode/comments/1r24g2i/i_automated_the_claude_code_and_codex_workflow/) · r/ClaudeCode · 190↑ 84 comments
- #969 [I kept building small tools for myself… it accidentally turned into a site with 300+ tools](https://www.reddit.com/r/SideProject/comments/1qxej4v/i_kept_building_small_tools_for_myself_it/) · r/SideProject · 26↑ 31 comments
- #973 [We tasked Opus 4.6 using agent teams to build a C compiler. Then we (mostly) walked away. Two weeks later, it ](https://www.reddit.com/r/singularity/comments/1qwur8p/we_tasked_opus_46_using_agent_teams_to_build_a_c/) · r/singularity · 409↑ 68 comments · link post
- #995 [I condensed 8 years of product design experience into a Claude skill, the results are impressive](https://www.reddit.com/r/ClaudeCode/comments/1q5dls7/i_condensed_8_years_of_product_design_experience/) · r/ClaudeCode · 111↑ 19 comments · image or video, not read
- #1017 [vLLM raising $150M confirms it: We have moved from the "Throughput Era" to the "Latency(Cold Starts)."](https://www.reddit.com/r/LocalLLaMA/comments/1qk68n8/vllm_raising_150m_confirms_it_we_have_moved_from/) · r/LocalLLaMA · 179↑ 90 comments
- #1026 [La supercherie de l'algorithme open source de X révèle surtout un vide sidéral et inquiétant](https://www.reddit.com/r/actutech/comments/1qis2q1/la_supercherie_de_lalgorithme_open_source_de_x/) · r/actutech · 91↑ 12 comments
- #1037 [Claude's new constitution](https://www.reddit.com/r/ClaudeCode/comments/1qj4o4p/claudes_new_constitution/) · r/ClaudeCode · 12↑ 4 comments · link post
- #1040 [X (formerly Twitter) Open Sources Recommendation Algorithm Powered by Grok](https://www.reddit.com/r/aicuriosity/comments/1qi5dki/x_formerly_twitter_open_sources_recommendation/) · r/aicuriosity · 26↑ 3 comments
- #1057 [The Ultimate Guide to Claude Code: Everything I learned from 3 months of production use](https://www.reddit.com/r/ClaudeCode/comments/1qb3262/the_ultimate_guide_to_claude_code_everything_i/) · r/ClaudeCode · 1↑ 2 comments
- #1061 [I built my own personal AI exocortex (local, private, learns my style) — and it now does 80–90% of my work and](https://www.reddit.com/r/LocalLLaMA/comments/1q7a9di/i_built_my_own_personal_ai_exocortex_local/) · r/LocalLLaMA · 0↑ 50 comments
- #1079 [Technical Deep Dive: How MiniMax M2 Optimizes Agentic Coding Workflows](https://www.reddit.com/r/OpenSourceeAI/comments/1pbl10p/technical_deep_dive_how_minimax_m2_optimizes/) · r/OpenSourceeAI · 3↑ 0 comments
- #1098 [Created a GitHub repo with 40+ tips for using Claude Code that I've learned over the past 10 months](https://www.reddit.com/r/ClaudeAI/comments/1pney8g/created_a_github_repo_with_40_tips_for_using/) · r/ClaudeAI · 65↑ 8 comments
- #1101 [Beyond the Hallucination: Fixing Chain of Thought with Verifiable Reasoning](https://www.reddit.com/r/PromptEngineering/comments/1po9nik/beyond_the_hallucination_fixing_chain_of_thought/) · r/PromptEngineering · 5↑ 11 comments
- #1105 [multiple coding assistants wrote deep technical reports → I graded them](https://www.reddit.com/r/ClaudeCode/comments/1pkvkhk/multiple_coding_assistants_wrote_deep_technical/) · r/ClaudeCode · 4↑ 4 comments
- #1110 [I Built 6 Apps using AI in 3 Months. Here's What Actually Works (And What's Complete BS)](https://www.reddit.com/r/ClaudeAI/comments/1phghtf/i_built_6_apps_using_ai_in_3_months_heres_what/) · r/ClaudeAI · 98↑ 87 comments · image or video, not read
- #1123 [Ellora: Enhancing LLMs with LoRA - Standardized Recipes for Capability Enhancement](https://www.reddit.com/r/LocalLLaMA/comments/1pejibu/ellora_enhancing_llms_with_lora_standardized/) · r/LocalLLaMA · 34↑ 5 comments · link post
- #1126 [Explication de l'algorithme "Attention is all you need" (architecture transformers) et son évolution depuis](https://www.reddit.com/r/DeveloppeursDuFutur/comments/1pc61hk/explication_de_lalgorithme_attention_is_all_you/) · r/DeveloppeursDuFutur · 14↑ 8 comments · link post
- #1171 [GPT-5.1, AI isn’t replacing jobs. AI spending is, Yann LeCun to depart Meta and many other AI-related links fr](https://www.reddit.com/r/OpenAI/comments/1oww7gs/gpt51_ai_isnt_replacing_jobs_ai_spending_is_yann/) · r/OpenAI · 8↑ 3 comments
- #1211 [Claude Code as Developer, Codex w/ GPT 5 as Manager](https://www.reddit.com/r/ClaudeCode/comments/1oihby5/claude_code_as_developer_codex_w_gpt_5_as_manager/) · r/ClaudeCode · 12↑ 10 comments
- #1283 [Scrapling v0.3 - Solve Cloudflare automatically and a lot more!](https://www.reddit.com/r/webscraping/comments/1n5t3p2/scrapling_v03_solve_cloudflare_automatically_and/) · r/webscraping · 302↑ 74 comments
- #1293 [LLM speedup breakthrough? 53x faster generation and 6x prefilling from NVIDIA](https://www.reddit.com/r/LocalLLaMA/comments/1n0iho2/llm_speedup_breakthrough_53x_faster_generation/) · r/LocalLLaMA · 1242↑ 158 comments
- #1305 [I asked 12 AI agents to make me a SaaS landing page. Which one is the best?](https://www.reddit.com/r/vibecoding/comments/1mvo4nj/i_asked_12_ai_agents_to_make_me_a_saas_landing/) · r/vibecoding · 61↑ 44 comments · image or video, not read
- #1313 [Analyzed 10,000+ Reddit discussions about GPT-5's launch week](https://www.reddit.com/r/OpenAI/comments/1mrs863/analyzed_10000_reddit_discussions_about_gpt5s/) · r/OpenAI · 317↑ 60 comments
- #1318 [Un bel exemple de science washing](https://www.reddit.com/r/zetetique/comments/1mqqldk/un_bel_exemple_de_science_washing/) · r/zetetique · 138↑ 67 comments
- #1330 [GEPA: Reflective Prompt Evolution Can Outperform Reinforcement Learning](https://www.reddit.com/r/LocalLLaMA/comments/1mi9eay/gepa_reflective_prompt_evolution_can_outperform/) · r/LocalLLaMA · 6↑ 3 comments
- #1336 [Open Source Voice Cloning at 16x real-time: Porting Chatterbox to vLLM](https://www.reddit.com/r/LocalLLaMA/comments/1mgmx8w/open_source_voice_cloning_at_16x_realtime_porting/) · r/LocalLLaMA · 183↑ 27 comments · link post

## Left out

Pure politics and society opinions (much of r/opinionnonpopulaire), piracy, image-generation showcases, memes and personal stories. If you want articles on French economics (pensions, debt, public spending), there is enough material in your saves for a separate section.
