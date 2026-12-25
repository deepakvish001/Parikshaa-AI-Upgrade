import java.io.*;
import java.util.*;

public class Main {
    // Return the number of clean stretches.
    static long countStretches(int n, int k, int[] w, int[] a) {
        HashMap<String, Integer> seen = new HashMap<>();
        long[] have = new long[k];
        long[] key = new long[k];
        seen.put(Arrays.toString(key), 1);
        long total = 0;
        for (int kind : a) {
            have[kind - 1]++;
            long full = have[0] / w[0];
            for (int j = 0; j < k; j++) key[j] = have[j] - full * w[j];
            String name = Arrays.toString(key);
            int times = seen.getOrDefault(name, 0);
            total += times;  // viz: look
            seen.put(name, times + 1);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] w = new int[k];
        for (int i = 0; i < k; i++) w[i] = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countStretches(n, k, w, a));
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
