import java.io.*;
import java.util.*;

public class Main {
    static long bestCheer(int[] w, int[] s, int[] v) {
        int n = w.length, most = 0, heaviest = 0;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) {
            order[i] = i;
            most = Math.max(most, s[i]);
            heaviest = Math.max(heaviest, w[i]);
        }
        int top = most + heaviest;
        Arrays.sort(order, (a, b) -> Integer.compare(w[a] + s[a], w[b] + s[b]));
        long low = -1000000000000L;
        long[] open = new long[top + 1], braced = new long[top + 1];
        Arrays.fill(open, low);
        Arrays.fill(braced, low);
        open[0] = 0;
        for (int i : order) {
            int span = Math.min(s[i], top - w[i]);
            long[] nextOpen = open.clone(), nextBraced = braced.clone();
            for (int x = 0; x <= top; x++) nextBraced[x] = Math.max(nextBraced[x], open[x] + v[i]);
            for (int x = 0; x <= span; x++) {
                nextOpen[x + w[i]] = Math.max(nextOpen[x + w[i]], open[x] + v[i]);
                nextBraced[x + w[i]] = Math.max(nextBraced[x + w[i]], braced[x] + v[i]);
            }
            open = nextOpen;
            braced = nextBraced;  // viz: boy
        }
        long answer = 0;
        for (long x : braced) answer = Math.max(answer, x);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] w = new int[n], s = new int[n], v = new int[n];
        for (int i = 0; i < n; i++) {
            w[i] = in.nextInt();
            s[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        System.out.println(bestCheer(w, s, v));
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
