-- Tre oppdiktede rader. Spørringen endrer ingen lagrede data.
SELECT navn
FROM (
    SELECT 'PC 01' AS navn, 'Ledig' AS status
    UNION ALL SELECT 'PC 02', 'Utlånt'
    UNION ALL SELECT 'PC 03', 'Ledig'
) AS utstyr
WHERE status = 'Ledig'
ORDER BY navn;
