import java.io.*;
import java.util.*;

public class Main {
    static long[] bestStrip(int n, int h, int[] a) {
        int top = 0;
        for (int x : a) top = Math.max(top, x);
        int[] atLeast = new int[top + 2];
        for (int x : a) atLeast[x]++;
        for (int v = top; v > 0; v--) atLeast[v] += atLeast[v + 1];
        long bestSize = 0, bestCost = -1;
        for (int s = 1; s <= top; s++) {
            long strips = 0;
            for (int v = 1; v <= top; v += s) strips += atLeast[v];
            long cost = strips * (s + h);  // viz: size
            if (bestCost < 0 || cost < bestCost) {
                bestSize = s;
                bestCost = cost;
            }
        }
        return new long[] {bestSize, bestCost};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), h = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long[] answer = bestStrip(n, h, a);
        System.out.println(answer[0] + " " + answer[1]);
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
