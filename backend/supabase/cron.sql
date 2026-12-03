create extension if not exists pg_cron;

select cron.unschedule(jobid)
from cron.job
where jobname = 'expire-listings';

select cron.schedule(
  'expire-listings',
  '* * * * *',
  $$
    update public.listings
    set status = 'EXPIRED'
    where status = 'AVAILABLE'
      and safe_until < now();
  $$
);
