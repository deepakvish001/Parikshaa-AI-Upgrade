import java.io.*;
import java.util.*;

public class Main {
    static long countPairs(int n, int[] village, int[] lang) {
        HashMap<Integer, Integer> sameVillage = new HashMap<>(), sameLang = new HashMap<>();
        HashMap<Long, Integer> sameBoth = new HashMap<>();
        long total = 0;
        for (int i = 0; i < n; i++) {
            long key = ((long) village[i] << 30) | lang[i];
            int a = sameVillage.getOrDefault(village[i], 0);
            int b = sameLang.getOrDefault(lang[i], 0);
            int c = sameBoth.getOrDefault(key, 0);
            total += (long) i - a - b + c;  // viz: add
            sameVillage.put(village[i], a + 1);
            sameLang.put(lang[i], b + 1);
            sameBoth.put(key, c + 1);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] village = new int[n], lang = new int[n];
        for (int i = 0; i < n; i++) village[i] = in.nextInt();
        for (int i = 0; i < n; i++) lang[i] = in.nextInt();
        System.out.println(countPairs(n, village, lang));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
