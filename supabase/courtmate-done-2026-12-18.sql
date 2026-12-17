-- CourtMate is finished: drop "Present" from the year and use past tense for the role.
update public.projects set year = '2026', role_detail = 'Designed and built the platform end to end as its full-stack developer.' where slug = 'courtmate';
