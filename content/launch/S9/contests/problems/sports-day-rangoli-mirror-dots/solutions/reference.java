import java.io.*;
import java.util.*;

public class Main {
    // Dot i is at (x[i], y[i]), for i = 0..n-1. Return the fewest dots to add.
    static int dotsToAdd(int n, int[] x, int[] y) {
        HashMap<Integer, ArrayList<Integer>> rows = new HashMap<>();
        for (int i = 0; i < n; i++) rows.computeIfAbsent(y[i], k -> new ArrayList<>()).add(x[i]);
        int total = 0;
        for (ArrayList<Integer> row : rows.values()) total += row.size() * row.size();
        long[] sums = new long[total];
        int at = 0;
        for (ArrayList<Integer> row : rows.values()) {
            int[] r = new int[row.size()];
            for (int i = 0; i < r.length; i++) r[i] = row.get(i);
            for (int a : r)
                for (int b : r)
                    sums[at++] = (long) a + b;  // viz: pair
        }
        Arrays.sort(sums);
        int best = 0, run = 0;
        for (int i = 0; i < total; i++) {
            run = (i > 0 && sums[i] == sums[i - 1]) ? run + 1 : 1;
            if (run > best) best = run;
        }
        return n - best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] x = new int[n];
        int[] y = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextInt();
            y[i] = in.nextInt();
        }
        System.out.println(dotsToAdd(n, x, y));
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
