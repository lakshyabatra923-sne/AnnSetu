create or replace function claim_listing(p_listing uuid, p_ngo uuid)
returns boolean
language plpgsql
as $$
begin
  update listings
  set
    status = 'CLAIMED',
    claimed_by = p_ngo,
    claimed_at = now()
  where id = p_listing
    and status = 'AVAILABLE'
    and safe_until > now();

  if found then
    update profiles
    set total_claims = total_claims + 1
    where id = p_ngo;

    return true;
  end if;

  return false;
end;
$$;

create or replace function collect_listing(p_listing uuid, p_ngo uuid)
returns boolean
language plpgsql
as $$
begin
  update listings
  set
    status = 'COLLECTED',
    collected_at = now()
  where id = p_listing
    and claimed_by = p_ngo
    and status = 'CLAIMED';

  if found then
    update profiles
    set successful_pickups = successful_pickups + 1
    where id = p_ngo;

    return true;
  end if;

  return false;
end;
$$;
